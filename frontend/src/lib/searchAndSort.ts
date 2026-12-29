import type { ServiceRequest } from "./api";

type Compare = (a: ServiceRequest, b: ServiceRequest) => number;

const COMPARE = {
  newest: (a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt),
  oldest: (a, b) => Date.parse(a.createdAt) - Date.parse(b.createdAt),
  highestBudget: (a, b) => Number(b.budget) - Number(a.budget),
  lowestBudget: (a, b) => Number(a.budget) - Number(b.budget),
  mostQuotes: (a, b) => b.quoteCount - a.quoteCount,
} satisfies Record<string, Compare>;

export type SortOrder = keyof typeof COMPARE;

export const SORT_OPTIONS: { value: SortOrder; label: string }[] = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "highestBudget", label: "Highest budget" },
  { value: "lowestBudget", label: "Lowest budget" },
  { value: "mostQuotes", label: "Most quotes" },
];

// Keeps the requests whose title or city contains the search text, then sorts them
export function searchAndSort(requests: ServiceRequest[], search: string, sortOrder: SortOrder) {
  const text = search.trim().toLowerCase();

  return requests
    .filter(({ title, city }) => `${title}\n${city}`.toLowerCase().includes(text))
    .sort(COMPARE[sortOrder]);
}
