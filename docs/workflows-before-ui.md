# Stakeholder management in UX: a workflow vs user flow worksheet

Stakeholder management in UX means agreeing with the company on how it works before
you design any screen. This page is the worksheet behind
[`workflow-mapper`](../agent/subagents/workflow-mapper/instructions.md). You can fill it in by hand or
let the agent do the first draft.

![Workflow vs user flow diagram for a bike workshop: five steps side by side, four marked as conflicts](images/workflow-vs-user-flow-diagram.png)

## The comparison table

Take one task. Write both sides. Mark every row where they disagree.

The example is fictional: a bike workshop that wants online booking.

| Step | Company workflow | User flow | Conflict |
|---|---|---|---|
| 1 | Mechanic looks at the bike | Rider picks a service | **Yes.** The rider picks before anyone knows the fault |
| 2 | Mechanic estimates the price | Rider expects a fixed price | **Yes.** The price is not final |
| 3 | Owner orders parts by phone | Rider picks a pickup date | **Yes.** The date depends on the supplier |
| 4 | Rider pays at the counter | Rider pays online | **Yes.** Prepayment needs a refund rule |
| 5 | Bike goes on the "ready" rack | Rider gets a message | No |

Four conflicts, and no screen has been drawn yet.

## One conflict, resolved

> **C-02: price is not final**
> Options: A) show a range and confirm after inspection. B) charge a fixed inspection fee first.
> Decision: A, by the workshop owner.
> Effect on the flow: a new step, "approve the final price".

## Legal questions to ask

These go to a qualified person in that market. They are not legal advice.

- Which personal data does the task collect, and does anyone involved include minors?
- Who holds the documents, for how long, and who can open them?
- What must the user see before paying or cancelling?
- Which accessibility rules apply to this product?

## Where it fits

![Workflows before UI in five stages: company workflows, conflicts, legal questions, main flows and edge cases, each with a gate and an owner](images/workflows-before-ui-process.png)

The [`workflows-before-ui`](../agent/skills/workflows-before-ui/SKILL.md) skill runs the five stages in order.

## Run it with the agent

```text
Map the company workflow in these notes and list the conflicts: <paste your notes>
Task: booking a repair. Market: Spain.
```

Next: [How to design user flows, from simple to edge cases](user-flows-step-by-step.md)

---
By [Vicente Hernaiz](https://vicentehernaiz.tech), product designer and UX engineer.
See the method behind real flows in the
[Centre Point Global case study](https://vicentehernaiz.tech/projects/centre-point-global).
<!-- When the article is live, add: Read the full article: [Stakeholder management in UX](https://vicentehernaiz.tech/stakeholder-management-ux-workflows-before-ui) -->
