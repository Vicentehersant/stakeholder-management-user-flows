---
name: workflows-before-ui
description: Runs discovery in order before any screen is designed — company workflows, conflicts with the user flow, legal questions, simple main flows, then edge cases. Use when starting a product, a redesign or a new feature, or when someone asks for UI and the flows are not agreed.
---

# Workflows Before UI

## Order of work
| Stage | Owner | Leaves behind | Gate |
|---|---|---|---|
| 1. Company workflows | `workflow-mapper` | `docs/flows/workflows.md` | Every step has an owner |
| 2. Conflicts | `workflow-mapper` | `docs/flows/conflicts.md` | No open conflict |
| 3. Legal questions | A qualified person | Answers added to `conflicts.md` | Each question answered or accepted as a risk by the client |
| 4. Main flows | `user-flow-designer` | `docs/flows/main-flows.md` | Client agrees the simple version |
| 5. Edge cases | `user-flow-designer` | `docs/flows/edge-cases.md` | No dead ends |

If the agents are not installed, follow the same stages yourself.

## Rules
- Do not generate UI until stage 4 passes. If the user wants to skip a stage, tell
  them which conflicts stay open, then do what they decide.
- One source: designers, developers and agents read the same files. When a decision
  changes, edit the file. Do not add a second version.
- Every statement is tagged stated, observed or assumed.
- The design system can start in parallel with tokens and base components.
  Flow-specific components wait for stage 4.

## Conflict template
```markdown
### C-01: <one line>
- Company workflow: <step, owner>
- User flow: <step>
- Why they disagree:
- Options: A) … B) …
- Decision: <option> by <name>, <date>
- Status: open | resolved
```

## Output format
Finish with: stage reached, gate status, open conflict ids, files written, and the
one decision that unblocks the most work.
