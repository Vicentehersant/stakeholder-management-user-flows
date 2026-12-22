import { unresolvedConflicts } from "../../agent/lib/decision.ts";

type Props = {
  flow: string;
  summary: string;
  openConflicts: string[];
  acceptedRisks: string[];
  onApprove: () => void;
  onReject: () => void;
};

/** The person decides here. Approve stays off while a conflict is open and nobody accepted it. */
export function ApprovalCard({ flow, summary, openConflicts, acceptedRisks, onApprove, onReject }: Props) {
  const blocked = unresolvedConflicts(openConflicts, acceptedRisks);
  return (
    <section className="fk fk-approval" aria-label={`Approval: ${flow}`}>
      <h3>Approve the main flow “{flow}”?</h3>
      <p>{summary}</p>
      <p className="fk-muted" role="status">
        {blocked.length > 0
          ? `Resolve or accept first: ${blocked.join(", ")}`
          : acceptedRisks.length > 0
            ? `Accepted risks: ${acceptedRisks.join(", ")}`
            : "No open conflicts"}
      </p>
      <div className="fk-actions">
        <button type="button" className="fk-button" data-primary disabled={blocked.length > 0} onClick={onApprove}>
          Approve flow
        </button>
        <button type="button" className="fk-button" onClick={onReject}>
          Ask for changes
        </button>
      </div>
    </section>
  );
}
