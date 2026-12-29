// "300.5" -> 300.5 and "1,200" -> 1200. Anything else gives NaN, which the API rejects.
export function parseBudget(text: string): number {
  const budget = text.trim();
  const hasThousandsCommas = /^\d{1,3}(,\d{3})+(\.\d+)?$/.test(budget);

  if (budget === "") return NaN; // Number("") would be 0
  return Number(hasThousandsCommas ? budget.replaceAll(",", "") : budget);
}

// "300.5" -> "AED 300.50"
export function formatBudget(budget: string): string {
  const amount = Number(budget).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return `AED ${amount}`;
}

// "2026-12-29T08:30:00.000Z" -> "29 Dec 2026"
export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

// 1 -> "1 quote", 3 -> "3 quotes"
export function formatQuoteCount(count: number): string {
  return `${count} ${count === 1 ? "quote" : "quotes"}`;
}
