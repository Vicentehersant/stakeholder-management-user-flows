import { z } from "zod";

export const MAX_MAIN_STEPS = 7;

export const flowStepSchema = z.object({
  id: z.string().regex(/^[A-Za-z][A-Za-z0-9_]*$/, "Use letters, digits and _ only").describe("Short id, such as price"),
  label: z.string().min(1),
  layer: z.enum(["main", "edge"]).describe("main = the path everyone takes, edge = what can go another way"),
  next: z.array(z.string()).describe("Ids of the steps that follow. Empty when the flow ends here"),
  end: z.boolean().optional().describe("The flow can end here"),
  trigger: z.string().optional().describe("Edge steps: what makes this happen, such as rejected"),
  waitsFor: z.string().optional().describe("What the user waits for at this step"),
  status: z.string().optional().describe("What the user sees while waiting"),
});

export const flowSchema = z.object({
  name: z.string().min(1),
  actor: z.string().min(1),
  goal: z.string().min(1),
  steps: z.array(flowStepSchema).min(2).describe("The first main step is where the flow starts"),
});

export type FlowStep = z.infer<typeof flowStepSchema>;
export type Flow = z.infer<typeof flowSchema>;

export type FlowIssue = { step?: string; problem: string; fix: string };
export type FlowReport = { mainSteps: number; edgeSteps: number; issues: FlowIssue[]; ready: boolean; mermaid: string };

function reachable(starts: string[], neighbours: Map<string, string[]>) {
  const seen = new Set(starts);
  const queue = [...starts];
  for (let id = queue.shift(); id !== undefined; id = queue.shift()) {
    for (const next of neighbours.get(id) ?? []) {
      if (!seen.has(next)) {
        seen.add(next);
        queue.push(next);
      }
    }
  }
  return seen;
}

const escapeLabel = (text: string) => text.replaceAll('"', "#quot;").replaceAll("\n", " ");

export function toMermaid(flow: Flow) {
  const byId = new Map(flow.steps.map((step) => [step.id, step]));
  const lines = ["flowchart LR"];
  for (const step of flow.steps) lines.push(`  ${step.id}["${escapeLabel(step.label)}"]`);
  for (const step of flow.steps) {
    for (const id of step.next) {
      const target = byId.get(id);
      if (!target) continue;
      const dashed = step.layer === "edge" || target.layer === "edge";
      const label = target.layer === "edge" && target.trigger ? `|"${escapeLabel(target.trigger)}"|` : "";
      lines.push(`  ${step.id} ${dashed ? "-.->" : "-->"}${label} ${id}`);
    }
  }
  return lines.join("\n");
}

/** Checks a flow for the problems that are easy to miss in a drawing. */
export function checkFlow(flow: Flow): FlowReport {
  const issues: FlowIssue[] = [];
  const ids = flow.steps.map((step) => step.id);
  for (const id of new Set(ids.filter((id, index) => ids.indexOf(id) !== index))) {
    issues.push({ step: id, problem: "Two steps share this id.", fix: "Give each step its own id." });
  }

  const byId = new Map(flow.steps.map((step) => [step.id, step]));
  const main = flow.steps.filter((step) => step.layer === "main");
  const edge = flow.steps.filter((step) => step.layer === "edge");
  const forward = new Map(flow.steps.map((step) => [step.id, step.next.filter((id) => byId.has(id))]));
  const backward = new Map<string, string[]>();
  for (const [from, targets] of forward) for (const to of targets) backward.set(to, [...(backward.get(to) ?? []), from]);

  if (main.length === 0) {
    issues.push({ problem: "There is no main path.", fix: "Draw the path most people take before any edge case." });
  }
  if (main.length > MAX_MAIN_STEPS) {
    issues.push({ problem: `The main path has ${main.length} steps.`, fix: `Split the flow or keep ${MAX_MAIN_STEPS} steps or fewer.` });
  }
  if (!flow.steps.some((step) => step.end)) {
    issues.push({ problem: "The flow has no end.", fix: "Mark the step where the user reaches the goal." });
  }

  const fromStart = reachable(main[0] ? [main[0].id] : [], forward);
  const toEnd = reachable(flow.steps.filter((step) => step.end).map((step) => step.id), backward);

  for (const step of flow.steps) {
    for (const id of step.next) {
      if (!byId.has(id)) issues.push({ step: step.id, problem: `It leads to "${id}", which does not exist.`, fix: "Add the step or correct the id." });
    }
    if (step.layer === "main" && step.next.filter((id) => byId.get(id)?.layer === "main").length > 1) {
      issues.push({ step: step.id, problem: "The main path branches here.", fix: "Keep one path and move the other to an edge case." });
    }
    if (!fromStart.has(step.id)) issues.push({ step: step.id, problem: "Nothing leads here.", fix: "Connect it or remove it." });
    if (!toEnd.has(step.id)) issues.push({ step: step.id, problem: "Dead end: the user cannot finish from here.", fix: "Lead back to the main path or mark an end." });
    if (step.waitsFor && !step.status) issues.push({ step: step.id, problem: `The user waits for ${step.waitsFor} without a visible status.`, fix: "Say what they see while they wait." });
    if (step.layer === "edge" && !step.trigger) issues.push({ step: step.id, problem: "The edge case has no trigger.", fix: "Say what makes it happen." });
  }

  return { mainSteps: main.length, edgeSteps: edge.length, issues, ready: issues.length === 0, mermaid: toMermaid(flow) };
}
