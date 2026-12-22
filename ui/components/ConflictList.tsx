import type { Conflict, ConflictKind } from "../../agent/lib/workflow.ts";

const TITLES: Record<ConflictKind, string> = {
  "hidden-approval": "Approval the user cannot see",
  "hidden-wait": "Wait the user is not told about",
  "different-order": "Steps in a different order",
  "missing-data": "Data nobody asks for",
  "unused-data": "Data nobody uses",
  "no-owner": "Step nobody handles",
};

export function ConflictList({ conflicts }: { conflicts: Conflict[] }) {
  if (conflicts.length === 0) return <p className="fk fk-muted">No open conflicts. You can design the flow.</p>;
  return (
    <ul className="fk fk-conflicts">
      {conflicts.map((conflict) => (
        <li key={conflict.id}>
          <span className="fk-tag">{conflict.id}</span>
          <h3>{TITLES[conflict.kind]}</h3>
          <p className="fk-muted">{conflict.detail}</p>
        </li>
      ))}
    </ul>
  );
}
