import type { FaqItem } from "@/types";

/**
 * Ranks FAQs matching a search query.
 * Priority:
 * 1. Exact phrase match at the start of the question
 * 2. Exact phrase match anywhere in the question
 * 3. All query words present in the question (e.g. "how does" -> "How much does...", "How long does...")
 * 4. Exact phrase match in category or answer
 */
export function rankMatchingFaqs(items: FaqItem[], rawQuery: string): FaqItem[] {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return items;

  const words = q.split(/\s+/).filter(Boolean);

  const scored: { item: FaqItem; rank: number }[] = [];

  for (const item of items) {
    const questionLower = item.question.toLowerCase();
    const answerLower = item.answer.toLowerCase();
    const categoryLower = item.category.toLowerCase();

    if (questionLower.startsWith(q)) {
      scored.push({ item, rank: 1 });
    } else if (questionLower.includes(q)) {
      scored.push({ item, rank: 2 });
    } else if (words.length > 1 && words.every((w) => questionLower.includes(w))) {
      scored.push({ item, rank: 3 });
    } else if (categoryLower.includes(q) || answerLower.includes(q)) {
      scored.push({ item, rank: 4 });
    } else if (
      words.length > 1 &&
      words.every((w) => questionLower.includes(w) || answerLower.includes(w))
    ) {
      scored.push({ item, rank: 5 });
    }
  }

  scored.sort((a, b) => a.rank - b.rank);
  return scored.map((entry) => entry.item);
}
