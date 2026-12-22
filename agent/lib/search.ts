export type Note = { id: string; title: string; text: string };
export type Match = Note & { score: number };

const STOP = new Set("a an and are as at be by for from has have how in is it of on or that the their them they this to what when with your".split(" "));

const words = (text: string) =>
  (text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [])
    .filter((word) => !STOP.has(word))
    .map((word) => (word.length > 3 ? word.replace(/(ing|ed|es|s)$/, "") : word));

/** Ranks notes with BM25: keyword retrieval, no vector database and no API key. */
export function searchNotes(notes: Note[], query: string, limit = 3): Match[] {
  const K = 1.4;
  const B = 0.6;
  const docs = notes.map((note) => words(`${note.title} ${note.title} ${note.text}`));
  const average = docs.reduce((sum, doc) => sum + doc.length, 0) / Math.max(docs.length, 1);
  const terms = [...new Set(words(query))];

  return notes
    .map((note, index) => {
      const doc = docs[index]!;
      const score = terms.reduce((sum, term) => {
        const count = doc.filter((word) => word === term).length;
        if (count === 0) return sum;
        const inDocs = docs.filter((other) => other.includes(term)).length;
        const rarity = Math.log(1 + (docs.length - inDocs + 0.5) / (inDocs + 0.5));
        return sum + (rarity * count * (K + 1)) / (count + K * (1 - B + (B * doc.length) / average));
      }, 0);
      return { ...note, score: Math.round(score * 100) / 100 };
    })
    .filter((match) => match.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}
