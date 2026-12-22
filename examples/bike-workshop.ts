import type { Comparison } from "../agent/lib/workflow.ts";
import type { Flow } from "../agent/lib/flow.ts";

/** Fictional example: a bike workshop that wants online booking. */
export const booking: Comparison = {
  task: "Book a repair",
  company: [
    { id: "c1", owner: "Mechanic", action: "Inspect the bike", needs: ["problem"], shownToUser: true, source: "stated" },
    { id: "c2", owner: "Mechanic", action: "Set the final price", approval: true, source: "stated" },
    { id: "c3", owner: "Owner", action: "Order the parts", waitsFor: "the supplier", source: "stated" },
    { id: "c4", owner: "Counter", action: "Take the payment", needs: ["phone"], shownToUser: true, source: "observed" },
    { id: "c5", owner: "Mechanic", action: "Put the bike on the ready rack", shownToUser: true, source: "assumed" },
  ],
  user: [
    { id: "u1", action: "Describe the problem", gives: ["problem"], source: "stated" },
    { id: "u2", action: "Pay online", gives: ["phone", "home address"], source: "stated" },
    { id: "u3", action: "See the final price", source: "stated" },
    { id: "u4", action: "Collect the bike", source: "stated" },
  ],
  links: [
    { company: "c1", user: "u1" },
    { company: "c2", user: "u3" },
    { company: "c4", user: "u2" },
    { company: "c5", user: "u4" },
  ],
};

export const repairFlow: Flow = {
  name: "Book a repair",
  actor: "Rider",
  goal: "Get the bike fixed at a known price",
  steps: [
    { id: "describe", label: "Describe the problem", layer: "main", next: ["range", "photo"] },
    { id: "range", label: "See a price range", layer: "main", next: ["dropoff"] },
    { id: "dropoff", label: "Drop off the bike", layer: "main", next: ["approve", "stock"] },
    {
      id: "approve", label: "Approve the final price", layer: "main", next: ["collect", "rejected"],
      waitsFor: "the inspection", status: "Inspection in progress, price by 18:00",
    },
    { id: "collect", label: "Collect the bike", layer: "main", next: [], end: true },
    { id: "photo", label: "Ask for a photo", layer: "edge", trigger: "photo missing", next: ["describe"] },
    { id: "stock", label: "Propose a new date", layer: "edge", trigger: "part not in stock", next: ["approve"] },
    { id: "rejected", label: "Pay the inspection only", layer: "edge", trigger: "price rejected", next: ["collect"] },
  ],
};
