---
name: workflows-before-ui
description: Use at the start of a product, a redesign or a feature, or when someone asks for UI and the flows are not agreed. Sets the order of work and the gate for each stage.
---

# Workflows before UI

| Stage | Who | Gate |
|---|---|---|
| 1. Company workflows | `workflow-mapper` | Every step has an owner |
| 2. Conflicts | `workflow-mapper` | None open, or accepted as a risk by the user |
| 3. Legal questions | A qualified person | Each one answered, or accepted as a risk by the user |
| 4. Main flow | `user-flow-designer` | A person approves it in `approve_main_flow` |
| 5. Edge cases | `user-flow-designer` | `check_flow` returns no issues |

## Order

- Finish a stage before you start the next one. If something new breaks an earlier
  gate, go back to that stage and say so.
- Work on one task at a time. Start with the one the business stops without.
- UI work can start after stage 4. Tokens and base components can start any time.

## Definition of done for a flow

Each step has an entry point, one main action, its error and empty states, and a clear
way out.

## Files

Keep one source. Write to `docs/flows/` and edit the file when a decision changes:
`workflows.md`, `conflicts.md`, `main-flows.md`, `edge-cases.md`.
