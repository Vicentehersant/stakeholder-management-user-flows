export type Gate = { name: string; gate: string };

export const GATES: Gate[] = [
  { name: "Company workflows", gate: "Every step has an owner" },
  { name: "Conflicts", gate: "None left open" },
  { name: "Legal questions", gate: "Each one answered" },
  { name: "Main flow", gate: "A person approves" },
  { name: "Edge cases", gate: "No dead ends" },
];

/** Where the project is. A stage opens only when the gate before it passes. */
export function GateStepper({ current, gates = GATES }: { current: number; gates?: Gate[] }) {
  return (
    <ol className="fk fk-gates" aria-label="Stages">
      {gates.map(({ name, gate }, index) => {
        const state = index < current ? "done" : index === current ? "current" : "locked";
        return (
          <li key={name} data-state={state} aria-current={state === "current" ? "step" : undefined}>
            <span>{state === "done" ? "Done" : state === "current" ? "Now" : "Locked"}</span>
            <strong>{name}</strong>
            <span>{gate}</span>
          </li>
        );
      })}
    </ol>
  );
}
