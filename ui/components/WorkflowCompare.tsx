import type { Comparison, Conflict } from "../../agent/lib/workflow.ts";
import { FlowNode } from "./FlowNode.tsx";

type Props = { comparison: Comparison; conflicts: Conflict[] };

/** Company steps next to user steps, with the conflicts between them. */
export function WorkflowCompare({ comparison, conflicts }: Props) {
  const { company, user, links } = comparison;
  const userById = new Map(user.map((step) => [step.id, step]));
  const linked = new Set(links.map((link) => link.user));
  const rows = [
    ...company.map((step) => ({
      company: step,
      user: links.filter((link) => link.company === step.id).flatMap((link) => userById.get(link.user) ?? []),
    })),
    ...user.filter((step) => !linked.has(step.id)).map((step) => ({ company: undefined, user: [step] })),
  ];

  return (
    <section className="fk fk-compare" aria-label={`Workflow and user flow: ${comparison.task}`}>
      <div className="fk-compare-head" aria-hidden="true">
        <span>What the company does</span>
        <span>What the user expects</span>
      </div>
      <ol>
        {rows.map((row) => {
          const found = conflicts.filter(
            (conflict) =>
              (conflict.company !== undefined && conflict.company === row.company?.id) ||
              (conflict.company === undefined && row.user.some((step) => step.id === conflict.user)),
          );
          return (
            <li className="fk-pair" key={row.company?.id ?? row.user[0]?.id}>
              {row.company && (
                <FlowNode kind="company" note={row.company.owner}>
                  {row.company.action}
                </FlowNode>
              )}
              <div className="fk-link">
                {found.length > 0 ? (
                  found.map((conflict) => (
                    <span className="fk-tag" key={conflict.id}>
                      {conflict.id}
                    </span>
                  ))
                ) : (
                  <span className="fk-tag" data-ok>
                    Match
                  </span>
                )}
              </div>
              {row.user.map((step) => (
                <FlowNode kind="user" key={step.id}>
                  {step.action}
                </FlowNode>
              ))}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
