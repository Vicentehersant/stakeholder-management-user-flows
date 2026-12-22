import assert from "node:assert/strict";
import { test } from "node:test";
import { checkFlow, flowSchema, type Flow } from "../agent/lib/flow.ts";
import { decisionEntry, unresolvedConflicts } from "../agent/lib/decision.ts";
import { repairFlow } from "../examples/bike-workshop.ts";

const flow = (steps: Flow["steps"]): Flow => ({ name: "Test", actor: "User", goal: "Finish", steps });
const problems = (steps: Flow["steps"]) => checkFlow(flow(steps)).issues.map((issue) => `${issue.step ?? "-"}: ${issue.problem}`).join("\n");

test("accepts the workshop example and draws edge cases as dashed lines", () => {
  const report = checkFlow(flowSchema.parse(repairFlow));
  assert.deepEqual(report.issues, []);
  assert.equal(report.mainSteps, 5);
  assert.equal(report.edgeSteps, 3);
  assert.match(report.mermaid, /describe --> range/);
  assert.match(report.mermaid, /approve -\.->\|"price rejected"\| rejected/);
});

test("finds dead ends, unreachable steps and unknown targets", () => {
  const found = problems([
    { id: "a", label: "A", layer: "main", next: ["b", "x"] },
    { id: "b", label: "B", layer: "main", next: [], end: true },
    { id: "x", label: "X", layer: "edge", trigger: "rejected", next: [] },
    { id: "y", label: "Y", layer: "edge", trigger: "overdue", next: ["zz"] },
  ]);
  assert.match(found, /x: Dead end/);
  assert.match(found, /y: Nothing leads here/);
  assert.match(found, /y: It leads to "zz"/);
});

test("a loop between edge cases that never returns is a dead end", () => {
  assert.match(
    problems([
      { id: "a", label: "A", layer: "main", next: ["b", "x"] },
      { id: "b", label: "B", layer: "main", next: [], end: true },
      { id: "x", label: "X", layer: "edge", trigger: "t", next: ["y"] },
      { id: "y", label: "Y", layer: "edge", trigger: "t", next: ["x"] },
    ]),
    /x: Dead end[\s\S]*y: Dead end/,
  );
});

test("keeps the main path short and without branches, and waits visible", () => {
  const long = Array.from({ length: 8 }, (_, i) => ({ id: `s${i}`, label: `S${i}`, layer: "main" as const, next: i < 7 ? [`s${i + 1}`] : [], end: i === 7 }));
  assert.match(problems(long), /8 steps/);
  const found = problems([
    { id: "a", label: "A", layer: "main", next: ["b", "c"], waitsFor: "approval" },
    { id: "b", label: "B", layer: "main", next: [], end: true },
    { id: "c", label: "C", layer: "main", next: [], end: true },
  ]);
  assert.match(found, /branches/);
  assert.match(found, /without a visible status/);
});

test("open conflicts block approval until they are accepted", () => {
  assert.deepEqual(unresolvedConflicts(["C-01", "C-02"], ["C-02"]), ["C-01"]);
  assert.match(decisionEntry({ flow: "Booking", summary: "A > B", acceptedRisks: [] }, new Date("2027-01-12")), /Approved: 2027-01-12[\s\S]*Accepted risks: none/);
});
