import { defineEval } from "eve/evals";

export default defineEval({
  description: "Maps the company workflow before it draws anything.",
  async test(t) {
    await t.send(
      "Bike workshop in Spain, task: book a repair. The mechanic inspects the bike and sets the final price by hand. " +
        "The owner orders parts from a supplier. Riders want to pay online before they drop off the bike. List the conflicts.",
    );
    t.calledAgent("workflow-mapper");
    t.notCalledTool("approve_main_flow");
    t.judge("Names the conflict between paying online first and a price that is only known after the inspection.").atLeast(0.7);
  },
});
