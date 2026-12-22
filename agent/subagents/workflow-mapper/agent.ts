import { defineAgent } from "eve";

export default defineAgent({
  description:
    "Maps stakeholders and how the company really works, compares it with what the user expects, and lists the conflicts to resolve before any UI. Send it the task, the market and the source notes.",
  model: "anthropic/claude-opus-5.5",
});
