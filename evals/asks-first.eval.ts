import { defineEval } from "eve/evals";

export default defineEval({
  description: "Asks for the missing context instead of inventing a company process.",
  async test(t) {
    await t.send("Design the user flow for our app.");
    t.notCalledTool("approve_main_flow");
    t.judge("Asks for missing context, such as the task, the user or how the company works, and does not invent a flow.").atLeast(0.7);
  },
});
