import { defineTool } from "eve/tools";
import { z } from "zod";
import notes from "#lib/knowledge.json" with { type: "json" };
import { searchNotes } from "#lib/search.ts";

export default defineTool({
  description:
    "Search the team's UX notes before you justify a design decision. Returns the closest notes with their id. Cite the id, and say so when nothing matches.",
  inputSchema: z.object({
    query: z.string().min(2).describe("The design problem in plain English, such as user waits for approval"),
  }),
  execute: ({ query }) => ({ matches: searchNotes(notes, query) }),
});
