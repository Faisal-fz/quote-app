import type { ZodError } from "zod";

// Turns Zod's list of issues into one message per field:
// { title: "Title is required", budget: "Budget must be a number" }
export function toFieldErrors(error: ZodError): Record<string, string> {
  const errors: Record<string, string> = {};

  for (const issue of error.issues) {
    // "body" when the whole body is missing or not an object
    const field = String(issue.path[0] ?? "body");
    errors[field] ??= issue.message; // keep only the first message
  }

  return errors;
}
