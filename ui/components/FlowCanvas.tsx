import type { Flow } from "../../agent/lib/flow.ts";
import { FlowNode } from "./FlowNode.tsx";

type Props = { flow: Flow; /** Hide the edge cases to show pass 1 */ showEdges?: boolean };

/** The main path from top to bottom, with each edge case next to the step it leaves from. */
export function FlowCanvas({ flow, showEdges = true }: Props) {
  const byId = new Map(flow.steps.map((step) => [step.id, step]));
  const edgesOf = (id: string) =>
    (byId.get(id)?.next ?? []).flatMap((next) => {
      const step = byId.get(next);
      return step?.layer === "edge" ? [step] : [];
    });

  return (
    <ol className="fk fk-flow" aria-label={`User flow: ${flow.name}`}>
      {flow.steps
        .filter((step) => step.layer === "main")
        .map((step) => {
          const edges = showEdges ? edgesOf(step.id) : [];
          return (
            <li key={step.id}>
              <FlowNode kind="user" note={step.status}>
                {step.label}
              </FlowNode>
              {edges.length > 0 && (
                <ul className="fk-edges" aria-label={`Edge cases of ${step.label}`}>
                  {edges.map((edge) => (
                    <li key={edge.id}>
                      <FlowNode kind="edge" note={edge.trigger && `When: ${edge.trigger}`}>
                        {edge.label}{" "}
                        <span className="fk-back">
                          → {edge.next.map((id) => byId.get(id)?.label ?? id).join(", ") || "ends here"}
                        </span>
                      </FlowNode>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
    </ol>
  );
}
