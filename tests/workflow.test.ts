import assert from "node:assert/strict";
import { test } from "node:test";
import { compareWorkflow, comparisonSchema } from "../agent/lib/workflow.ts";
import { booking } from "../examples/bike-workshop.ts";

test("finds each kind of conflict in the workshop example", () => {
  const { conflicts, gate, assumptions } = compareWorkflow(comparisonSchema.parse(booking));
  assert.deepEqual(conflicts.map((c) => c.kind), ["hidden-approval", "hidden-wait", "different-order", "unused-data"]);
  assert.equal(conflicts[0]?.id, "C-01");
  assert.equal(gate, "BLOCKED");
  assert.deepEqual(assumptions, ["c5: Put the bike on the ready rack"]);
});

test("opens the gate when both sides agree", () => {
  const result = compareWorkflow({
    task: "Ask a question",
    company: [{ id: "c1", owner: "Team", action: "Reply", needs: ["Email"], source: "stated" }],
    user: [{ id: "u1", action: "Send a message", gives: ["email "], source: "stated" }],
    links: [{ company: "c1", user: "u1" }],
  });
  assert.deepEqual(result.conflicts, []);
  assert.equal(result.gate, "READY FOR FLOWS");
});

test("finds missing data and steps nobody handles", () => {
  const { conflicts } = compareWorkflow({
    task: "Join",
    company: [{ id: "c1", owner: "Team", action: "Create the account", needs: ["email"], source: "stated" }],
    user: [{ id: "u1", action: "Join", source: "stated" }],
    links: [],
  });
  assert.deepEqual(conflicts.map((c) => c.kind), ["no-owner", "missing-data"]);
});

test("rejects links to steps that do not exist and repeated ids", () => {
  assert.throws(() => compareWorkflow({ ...booking, links: [{ company: "c9", user: "u1" }] }), /unknown company step "c9"/);
  assert.throws(() => compareWorkflow({ ...booking, user: [...booking.user, booking.user[0]!] }), /used twice/);
});
