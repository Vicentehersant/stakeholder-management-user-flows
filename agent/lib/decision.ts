export function unresolvedConflicts(open: string[], accepted: string[]) {
  return open.filter((id) => !accepted.includes(id));
}

export function decisionEntry(
  { flow, summary, acceptedRisks }: { flow: string; summary: string; acceptedRisks: string[] },
  date: Date,
) {
  const risks = acceptedRisks.length > 0 ? acceptedRisks.join(", ") : "none";
  return `\n## ${flow}\n\n- Approved: ${date.toISOString().slice(0, 10)}\n- Main path: ${summary}\n- Accepted risks: ${risks}\n`;
}
