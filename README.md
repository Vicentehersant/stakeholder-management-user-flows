![Stakeholder management and user flows: company steps and user steps in one flow](banner.png)

# Stakeholder Management and User Flows for UX

Agree on how the company works before you draw what the user sees. This repo has an
AI agent, React components and two guides that take a project from stakeholder
workflows to user flows with edge cases. No screens until the flows are agreed.

**You can use it without AI.** The guides are worksheets you can fill in by hand.

| Start here | What you get |
|---|---|
| [Workflow vs user flow worksheet](docs/workflows-before-ui.md) | A side-by-side table to find conflicts before the UI |
| [How to design user flows, step by step](docs/user-flows-step-by-step.md) | Main path first, edge cases second, with diagrams to copy |

## The problem

A user flow shows what the user does. The company has steps too: someone checks a
document, approves an account or waits for a supplier. If you find those steps after
the UI is designed, the change is expensive.

![Workflow vs user flow diagram: five steps side by side, four marked as conflicts](docs/images/workflow-vs-user-flow-diagram.png)

## The method

![Five stages: company workflows, conflicts, legal questions, main flows and edge cases, each with a gate and an owner](docs/images/workflows-before-ui-process.png)

1. **Company workflows.** Who does what today, and what they approve by hand.
2. **Conflicts.** Every point where the company and the user disagree.
3. **Legal questions.** Asked early, answered by a qualified person.
4. **Main flows.** Seven steps or fewer, no branches, agreed with the client.
5. **Edge cases.** Rejected, revised, overdue, duplicate, cancelled and the rest.

## What's inside

Built on [eve](https://eve.dev), Vercel's open-source agent framework, in TypeScript.

| Piece | Type | What it does |
|---|---|---|
| [`agent/`](agent/instructions.md) | Agent | Coordinates the five stages and asks before it guesses |
| [`workflow-mapper`](agent/subagents/workflow-mapper/instructions.md) | Subagent | Maps stakeholders and company steps, then calls `compare_workflow` |
| [`user-flow-designer`](agent/subagents/user-flow-designer/instructions.md) | Subagent | Draws the main path, then the edge cases, and calls `check_flow` |
| [`compare_workflow`](agent/lib/workflow.ts) | Tool | Finds hidden approvals and waits, steps out of order, missing or unused data |
| [`check_flow`](agent/lib/flow.ts) | Tool | Finds dead ends, branches in the main path and waits without a status. Returns a mermaid diagram |
| [`search_ux_notes`](agent/lib/search.ts) | Tool | Retrieval (RAG) over [`knowledge.json`](agent/lib/knowledge.json), so decisions cite a note |
| [`approve_main_flow`](agent/tools/approve_main_flow.ts) | Tool | Stops and waits for a person. Refused while a conflict is open |
| [`agent/skills/`](agent/skills) | Skills | The order of work and the legal questions to ask |
| [`ui/`](ui/components) | React components | Show the results of the tools |

The checks are plain code, so the same input always gives the same conflicts. The
model writes the options and the recommendation. A person decides.

## Run the agent

You need Node 24 or newer.

```bash
git clone https://github.com/Vicentehersant/stakeholder-management-user-flows.git
cd stakeholder-management-user-flows
npm install
npx eve dev
```

Use `/login` in the terminal to connect a model provider, and `/model` to change the
model. Model calls are billed by the provider you choose. Then try:

```text
Bike workshop in Spain, task: book a repair. The mechanic inspects the bike and sets
the final price by hand. Riders want to pay online before they drop off the bike.
List the conflicts.
```

To put it online, run `npx eve deploy`. Replace `placeholderAuth()` in
[`agent/channels/eve.ts`](agent/channels/eve.ts) with your own sign-in before you let
people in from a browser.

## UI components

![Demo of the components: stages, workflow comparison, conflicts, user flow and approval](docs/images/ui-components.png)

```bash
npm run ui
```

| Component | Shows |
|---|---|
| `GateStepper` | The stage the project is in |
| `WorkflowCompare` | Company steps next to user steps, with the conflicts between them |
| `ConflictList` | Each conflict in plain words |
| `FlowCanvas` | The main path, with the edge cases on or off |
| `ApprovalCard` | The decision. Approve stays off while a conflict is open |
| `FlowNode`, `PixelFrame` | The pieces the others are made of |

They take the output of the tools as props. Colors live in
[`ui/tokens.css`](ui/tokens.css), so you can use your own brand.

## Make it yours

- Replace the notes in `agent/lib/knowledge.json` with your team's research and rules.
- Edit the instructions. They are markdown.
- Run `npm test` for the checks and `npm run eval` to grade the agent with a real model.

These are first versions. The code checks have tests. The evals have not been run
against a real model yet. If something fails on your project, open an issue.

## FAQ

**What is the difference between a workflow and a user flow?**
A workflow is how the company gets a task done. A user flow is what the user does to
reach a goal. The same task has both, and they often disagree.

**When do you add edge cases to a user flow?**
After the main path is simple and agreed.

**Does this give legal advice?**
No. It lists questions for a qualified person in your market.

## Related

- [vhs-agents-and-skills](https://github.com/Vicentehersant/vhs-agents-and-skills): the same method as Claude Code subagents, plus a wider collection for UX, design systems, accessibility, research and SEO
- [Centre Point Global case study](https://vicentehernaiz.tech/projects/centre-point-global): real flows with their edge cases

## Author

**Vicente Hernaiz**, product designer and UX engineer ·
[vicentehernaiz.tech](https://vicentehernaiz.tech) ·
[LinkedIn](https://www.linkedin.com/in/vicente-hernaiz-ux)

[MIT License](LICENSE)
