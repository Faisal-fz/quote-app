import type { Category } from "./categories";

const REQUESTS_URL = `${process.env.NEXT_PUBLIC_API_URL}/requests`;

export type ServiceRequest = {
  id: number;
  title: string;
  category: Category;
  customCategory: string | null;
  budget: string; // the API sends money as text, so no digits are lost
  city: string;
  quoteCount: number;
  createdAt: string;
};

export type NewRequest = {
  title: string;
  category: string;
  customCategory?: string;
  budget: number;
  city: string;
};

export type FieldErrors = Partial<Record<keyof NewRequest, string>>;

// An empty category means "all"
export async function fetchRequests(category: string): Promise<ServiceRequest[]> {
  const query = category ? `?category=${category}` : "";
  const response = await fetch(REQUESTS_URL + query);

  // fetch only fails by itself when there is no answer, so check for 400 and 500 here
  if (!response.ok) {
    throw new Error(`Loading requests failed with status ${response.status}`);
  }

  const body = await response.json();
  return body.data;
}

// Returns the wrong fields, or null when the request was saved
export async function createRequest(newRequest: NewRequest): Promise<FieldErrors | null> {
  const response = await fetch(REQUESTS_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newRequest),
  });

  if (response.ok) return null;

  if (response.status === 400) {
    const body = await response.json();
    if (body.errors) return body.errors;
  }

  throw new Error(`Creating the request failed with status ${response.status}`);
}
