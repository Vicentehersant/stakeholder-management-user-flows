import assert from "node:assert/strict";
import { test } from "node:test";
import notes from "../agent/lib/knowledge.json" with { type: "json" };
import { searchNotes } from "../agent/lib/search.ts";

const top = (query: string) => searchNotes(notes, query)[0]?.id;

test("finds the note that fits the problem", () => {
  assert.equal(top("the user waits for approval and sees nothing"), "system-status");
  assert.equal(top("a document was rejected"), "error-recovery");
  assert.equal(top("too many options to choose from"), "hick");
  assert.equal(top("people leave the form halfway"), "resume");
});

test("returns nothing when no note matches", () => {
  assert.deepEqual(searchNotes(notes, "quarterly tax invoice"), []);
});
