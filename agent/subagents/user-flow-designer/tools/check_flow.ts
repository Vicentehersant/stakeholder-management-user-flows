import { defineTool } from "eve/tools";
import { checkFlow, flowSchema } from "#lib/flow.ts";

export default defineTool({
  description:
    "Check a user flow and draw it. Finds dead ends, steps nothing leads to, branches in the main path, waits without a status and edge cases without a trigger. Returns the issues and a mermaid diagram.",
  inputSchema: flowSchema,
  execute: (input) => checkFlow(input),
});
