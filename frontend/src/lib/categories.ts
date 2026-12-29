// The keys match the ServiceCategory enum in the API
export const CATEGORY_LABELS = {
  HOME_IMPROVEMENT: "Home improvement",
  IT_SERVICES: "IT services",
  CLEANING: "Cleaning",
  MOVING_RELOCATION: "Moving and relocation",
  PLUMBING: "Plumbing",
  ELECTRICAL: "Electrical",
  OTHER: "Other",
};

export type Category = keyof typeof CATEGORY_LABELS;

// [{ value: "PLUMBING", label: "Plumbing" }, ...] for the dropdowns
export const CATEGORY_OPTIONS = Object.entries(CATEGORY_LABELS).map(
  ([value, label]) => ({ value, label }),
);
