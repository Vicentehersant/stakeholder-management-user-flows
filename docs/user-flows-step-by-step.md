# How to design user flows: from a simple path to edge cases

To design a user flow, draw the main path with no branches, agree it with the
company, then add the edge cases as a second layer. This page shows both passes with
diagrams you can copy.

The example is fictional: booking a repair at a bike workshop.

![User flow example for a bike repair booking: five main steps on the left and six edge cases branching off on the right](images/user-flow-example-edge-cases.png)

## Pass 1: the main path

```mermaid
flowchart LR
  A[Describe the problem] --> B[See a price range] --> C[Drop off the bike] --> D[Approve the final price] --> E[Collect the bike]
```

Five steps, one actor, no branches. Changing it takes minutes, so people do change it.

## Weigh the three forces

| Step | Legal conditions | Company system | What clients want |
|---|---|---|---|
| See a price range | What must a quote include? | Mechanic cannot price unseen bikes | A number before the trip |
| Approve the final price | Is approval needed in writing? | Work stops until approved | Approve from the phone |
| Collect the bike | How long can the shop keep it? | Limited rack space | Collect after work |

If a force changes a step, edit pass 1 before you continue.

## Pass 2: the edge cases

```mermaid
flowchart LR
  A[Describe the problem] --> B[See a price range] --> C[Drop off the bike] --> D[Approve the final price] --> E[Collect the bike]
  A -. photo missing .-> P[Ask for a photo] -.-> A
  B -. no matching service .-> Q[Ask the shop] -.-> B
  D -. rejected .-> F[Pay inspection only] -.-> E
  D -. no answer in 48 h .-> G[Reminder with link] -.-> D
  C -. part not in stock .-> H[New date to confirm] -.-> D
  E -. not collected .-> I[Weekly reminder] -.-> E
```

| Step | Trigger | System response | User sees | Returns to |
|---|---|---|---|---|
| Describe | Photo missing | Asks for one | What to photograph | Describe |
| Price range | No matching service | Sends the question to the shop | When to expect an answer | Price range |
| Approve price | Rejected | Closes the repair | Inspection fee and pickup time | Collect |
| Approve price | No answer in 48 h | Sends a reminder | Link straight to the approval | Approve price |
| Drop off | Part not in stock | Proposes a new date | Reason and new date | Approve price |
| Collect | Not collected | Sends a weekly reminder | Opening hours | Collect |

## Edge-case checklist

Rejected · revised · overdue · missing data · duplicate · cancelled · no matching
option · waiting for approval · no account · no connection

## Run it with Claude Code

```text
Use the user-flow-designer agent on docs/flows/workflows.md.
Main flow: booking a repair. Pass 1 only.
```

Before this: [Workflow vs user flow worksheet](workflows-before-ui.md)

---
By [Vicente Hernaiz](https://vicentehernaiz.tech), product designer and UX engineer.
See finished flows with their edge cases in the
[Centre Point Global case study](https://vicentehernaiz.tech/projects/centre-point-global).
<!-- When the article is live, add: Read the full article: [How to design user flows](https://vicentehernaiz.tech/how-to-design-user-flows-step-by-step) -->
