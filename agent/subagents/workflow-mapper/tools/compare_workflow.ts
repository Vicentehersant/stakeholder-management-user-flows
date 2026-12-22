import { defineTool } from "eve/tools";
import { comparisonSchema, compareWorkflow } from "#lib/workflow.ts";

export default defineTool({
  description:
    "Compare a company workflow with a user flow. Returns the conflicts: hidden approvals and waits, steps in a different order, missing or unused data, and steps nobody handles.",
  inputSchema: comparisonSchema,
  execute: (input) => compareWorkflow(input),
});
