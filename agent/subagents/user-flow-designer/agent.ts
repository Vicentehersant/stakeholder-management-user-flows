import { defineAgent } from "eve";

export default defineAgent({
  description:
    "Turns agreed workflows into a simple main user flow, then adds the edge cases as a second layer. Send it the user, the goal, the agreed workflow and which pass you need.",
  model: "anthropic/claude-opus-5.5",
});
