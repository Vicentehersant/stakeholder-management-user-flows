import { useState } from "react";
import { createRoot } from "react-dom/client";
import { compareWorkflow } from "../../agent/lib/workflow.ts";
import { booking, repairFlow } from "../../examples/bike-workshop.ts";
import { ApprovalCard, ConflictList, FlowCanvas, GateStepper, PixelFrame, WorkflowCompare } from "../index.ts";
import "./demo.css";

// The demo runs the same functions as the agent's tools. No model is called.
const { conflicts } = compareWorkflow(booking);
const ids = conflicts.map((conflict) => conflict.id);

function Demo() {
  const [accepted, setAccepted] = useState<string[]>([]);
  const [decision, setDecision] = useState<"open" | "approved" | "changes">("open");
  const [edges, setEdges] = useState(true);
  const stage = decision === "approved" ? 4 : accepted.length === ids.length ? 3 : 1;

  return (
    <main className="fk demo">
      <header>
        <h1>Workflows before UI</h1>
        <p className="fk-muted">Fictional example: a bike workshop that wants online booking.</p>
      </header>

      <section id="gates">
        <h2>Stages</h2>
        <GateStepper current={stage} />
      </section>

      <section id="compare">
        <h2>Company workflow and user flow</h2>
        <WorkflowCompare comparison={booking} conflicts={conflicts} />
      </section>

      <section id="conflicts">
        <h2>Conflicts to resolve</h2>
        <ConflictList conflicts={conflicts} />
      </section>

      <section id="flow">
        <h2>User flow</h2>
        <PixelFrame>
          <FlowCanvas flow={repairFlow} showEdges={edges} />
        </PixelFrame>
        <div className="demo-row">
          <label>
            <input type="checkbox" checked={edges} onChange={(event) => setEdges(event.target.checked)} />
            Show edge cases
          </label>
        </div>
      </section>

      <section id="approval">
        <h2>Approval</h2>
        {decision === "open" ? (
          <ApprovalCard
            flow={repairFlow.name}
            summary="Describe > See a price range > Drop off > Approve the price > Collect"
            openConflicts={ids}
            acceptedRisks={accepted}
            onApprove={() => setDecision("approved")}
            onReject={() => setDecision("changes")}
          />
        ) : (
          <div className="fk-approval" role="status">
            <p>{decision === "approved" ? "Flow approved. UI work can start on the main path." : "Changes requested. The flow goes back to the designer."}</p>
            <div className="fk-actions">
              <button type="button" className="fk-button" onClick={() => setDecision("open")}>
                Decide again
              </button>
            </div>
          </div>
        )}
        <div className="demo-row" role="group" aria-label="Accept as a risk">
          {ids.map((id) => (
            <label key={id}>
              <input
                type="checkbox"
                checked={accepted.includes(id)}
                onChange={(event) => setAccepted(event.target.checked ? [...accepted, id] : accepted.filter((other) => other !== id))}
              />
              Accept {id}
            </label>
          ))}
        </div>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(<Demo />);
