import { defineTool } from "eve/tools";
import { z } from "zod";
import { decisionEntry, unresolvedConflicts } from "#lib/decision.ts";

const FILE = "docs/flows/decisions.md";

export default defineTool({
  description:
    "Ask a person to approve the main flow before any UI work starts. Refused while a conflict is open, unless the person accepts it as a risk.",
  inputSchema: z.object({
    flow: z.string().min(1).describe("Name of the flow"),
    summary: z.string().min(1).describe("The main path in one line, such as Sign up > Ask for a price > Accept"),
    openConflicts: z.array(z.string()).describe("Ids of every conflict that is still open. Use [] when none is"),
    acceptedRisks: z.array(z.string()).describe("Ids the user said they accept as a risk. Never add one yourself"),
  }),
  approval: {
    request: ({ toolInput }) => {
      const blocked = unresolvedConflicts(toolInput?.openConflicts ?? [], toolInput?.acceptedRisks ?? []);
      if (blocked.length > 0) {
        return { type: "denied", reason: `Resolve these conflicts first, or ask the user to accept them as a risk: ${blocked.join(", ")}.` };
      }
      return "user-approval";
    },
    prompt: ({ input }) => {
      const risks = input.acceptedRisks.length > 0 ? ` Accepted risks: ${input.acceptedRisks.join(", ")}.` : "";
      return `Approve the main flow "${input.flow}"? ${input.summary}.${risks}`;
    },
  },
  async execute(input, ctx) {
    const sandbox = await ctx.getSandbox();
    const previous = (await sandbox.readTextFile({ path: FILE })) ?? "# Decisions\n";
    await sandbox.writeTextFile({ path: FILE, content: previous + decisionEntry(input, new Date()) });
    return { approved: true, recordedIn: FILE, next: "Add the edge cases. UI work can start on the main path." };
  },
});
