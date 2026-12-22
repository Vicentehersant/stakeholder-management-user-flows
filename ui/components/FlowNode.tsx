import type { ReactNode } from "react";

export type FlowNodeProps = {
  /** user = what the user does, company = what the company does, edge = what can go another way */
  kind: "user" | "company" | "edge";
  note?: string;
  children: ReactNode;
};

export function FlowNode({ kind, note, children }: FlowNodeProps) {
  return (
    <div className="fk-node" data-kind={kind}>
      {children}
      {note && <small>{note}</small>}
    </div>
  );
}
