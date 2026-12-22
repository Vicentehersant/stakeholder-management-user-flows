![Stakeholder management and user flows: company steps and user steps in one flow](banner.png)

# Stakeholder Management and User Flows for UX

Agree on how the company works before you draw what the user sees. This repo has two
Claude Code agents, one skill and two guides that take a project from stakeholder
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

| Piece | Type | What it does |
|---|---|---|
| [`workflow-mapper`](agents/workflow-mapper.md) | Agent | Maps stakeholders and the company workflow, compares it with the user flow, lists conflicts |
| [`user-flow-designer`](agents/user-flow-designer.md) | Agent | Draws simple main flows, then adds edge cases as a second layer |
| [`workflows-before-ui`](skills/workflows-before-ui/SKILL.md) | Skill | Runs the five stages in order, with a gate after each one |

## Install in Claude Code

```bash
git clone https://github.com/Vicentehersant/stakeholder-management-user-flows.git
cd stakeholder-management-user-flows
mkdir -p ~/.claude/agents ~/.claude/skills
cp agents/*.md ~/.claude/agents/
cp -R skills/* ~/.claude/skills/
```

Then ask:

```text
Use the workflow-mapper agent on docs/meeting-notes.md.
Task: booking a repair. Market: Spain.
```

These are first versions. If something does not work on your project, open an issue.

## FAQ

**What is the difference between a workflow and a user flow?**
A workflow is how the company gets a task done. A user flow is what the user does to
reach a goal. The same task has both, and they often disagree.

**When do you add edge cases to a user flow?**
After the main path is simple and agreed.

**Does this give legal advice?**
No. It lists questions for a qualified person in your market.

## Related

- [vhs-agents-and-skills](https://github.com/Vicentehersant/vhs-agents-and-skills): the wider collection for UX, design systems, accessibility, research and SEO
- [Centre Point Global case study](https://vicentehernaiz.tech/projects/centre-point-global): real flows with their edge cases

## Author

**Vicente Hernaiz**, product designer and UX engineer ·
[vicentehernaiz.tech](https://vicentehernaiz.tech) ·
[LinkedIn](https://www.linkedin.com/in/vicente-hernaiz-ux)

[MIT License](LICENSE)
