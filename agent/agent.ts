import { defineAgent } from "eve";

export default defineAgent({
  // Any AI Gateway model works. Change it with `npx eve set model <provider/model>`.
  model: "anthropic/claude-opus-5.5",
});
