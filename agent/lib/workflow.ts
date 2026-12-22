import { z } from "zod";

/** Where a statement comes from. Assumptions must stay visible until someone confirms them. */
export const sourceSchema = z.enum(["stated", "observed", "assumed"]);

export const companyStepSchema = z.object({
  id: z.string().min(1).describe("Short id, such as c1"),
  owner: z.string().min(1).describe("Who does it: a role, a team or the system"),
  action: z.string().min(1),
  approval: z.boolean().optional().describe("A person has to approve something here"),
  waitsFor: z.string().optional().describe("What this step waits for, such as a supplier"),
  needs: z.array(z.string()).optional().describe("Data the company needs from the user here"),
  shownToUser: z.boolean().optional().describe("The user can see that this step is happening"),
  source: sourceSchema,
});

export const userStepSchema = z.object({
  id: z.string().min(1).describe("Short id, such as u1"),
  action: z.string().min(1),
  gives: z.array(z.string()).optional().describe("Data the user gives here"),
  source: sourceSchema,
});

export const comparisonSchema = z.object({
  task: z.string().min(1),
  company: z.array(companyStepSchema).min(1).describe("Company steps, in the order they happen"),
  user: z.array(userStepSchema).min(1).describe("User steps, in the order the user expects"),
  links: z
    .array(z.object({ company: z.string(), user: z.string() }))
    .describe("Pairs of steps that belong to the same moment"),
});

export type Comparison = z.infer<typeof comparisonSchema>;

export type ConflictKind =
  | "hidden-approval"
  | "hidden-wait"
  | "different-order"
  | "missing-data"
  | "unused-data"
  | "no-owner";

export type Conflict = {
  id: string;
  kind: ConflictKind;
  detail: string;
  company?: string;
  user?: string;
};

export type ComparisonResult = {
  task: string;
  conflicts: Conflict[];
  assumptions: string[];
  gate: "READY FOR FLOWS" | "BLOCKED";
};

const key = (value: string) => value.trim().toLowerCase();

function assertUnique(ids: string[], side: string) {
  const repeated = ids.find((id, index) => ids.indexOf(id) !== index);
  if (repeated) throw new Error(`The ${side} step id "${repeated}" is used twice. Give each step its own id.`);
}

/** Finds the points where the company workflow and the user flow disagree. */
export function compareWorkflow({ task, company, user, links }: Comparison): ComparisonResult {
  assertUnique(company.map((step) => step.id), "company");
  assertUnique(user.map((step) => step.id), "user");

  const companyIndex = new Map(company.map((step, index) => [step.id, index]));
  const userIndex = new Map(user.map((step, index) => [step.id, index]));
  for (const link of links) {
    if (!companyIndex.has(link.company)) throw new Error(`Link points to an unknown company step "${link.company}".`);
    if (!userIndex.has(link.user)) throw new Error(`Link points to an unknown user step "${link.user}".`);
  }

  const found: Omit<Conflict, "id">[] = [];

  for (const step of company) {
    if (step.shownToUser) continue;
    if (step.approval) {
      found.push({ kind: "hidden-approval", company: step.id, detail: `${step.owner} approves "${step.action}" and the user cannot see it.` });
    }
    if (step.waitsFor) {
      found.push({ kind: "hidden-wait", company: step.id, detail: `"${step.action}" waits for ${step.waitsFor} and the user is not told.` });
    }
  }

  const linkedUserSteps = new Set(links.map((link) => link.user));
  for (const step of user) {
    if (!linkedUserSteps.has(step.id)) {
      found.push({ kind: "no-owner", user: step.id, detail: `The user expects "${step.action}" and no company step handles it.` });
    }
  }

  for (const [index, first] of links.entries()) {
    for (const second of links.slice(index + 1)) {
      const companyGap = companyIndex.get(first.company)! - companyIndex.get(second.company)!;
      const userGap = userIndex.get(first.user)! - userIndex.get(second.user)!;
      if (companyGap * userGap < 0) {
        const [early, late] = userGap < 0 ? [first, second] : [second, first];
        found.push({
          kind: "different-order",
          company: early.company,
          user: early.user,
          detail:
            `The user expects "${user[userIndex.get(early.user)!]!.action}" before "${user[userIndex.get(late.user)!]!.action}", ` +
            `but the company does "${company[companyIndex.get(late.company)!]!.action}" before "${company[companyIndex.get(early.company)!]!.action}".`,
        });
      }
    }
  }

  const given = new Set(user.flatMap((step) => step.gives ?? []).map(key));
  const needed = new Set(company.flatMap((step) => step.needs ?? []).map(key));
  for (const step of company) {
    for (const item of step.needs ?? []) {
      if (!given.has(key(item))) {
        found.push({ kind: "missing-data", company: step.id, detail: `The company needs "${item}" and the user is never asked for it.` });
      }
    }
  }
  for (const step of user) {
    for (const item of step.gives ?? []) {
      if (!needed.has(key(item))) {
        found.push({ kind: "unused-data", user: step.id, detail: `The user gives "${item}" and no company step uses it. Remove it or say why it is needed.` });
      }
    }
  }

  const conflicts = found.map((conflict, index) => ({ id: `C-${String(index + 1).padStart(2, "0")}`, ...conflict }));
  const assumptions = [...company, ...user]
    .filter((step) => step.source === "assumed")
    .map((step) => `${step.id}: ${step.action}`);

  return { task, conflicts, assumptions, gate: conflicts.length === 0 ? "READY FOR FLOWS" : "BLOCKED" };
}
