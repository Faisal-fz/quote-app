import { z } from "zod";

export const categorySchema = z.enum(
  [
    "HOME_IMPROVEMENT",
    "IT_SERVICES",
    "CLEANING",
    "MOVING_RELOCATION",
    "PLUMBING",
    "ELECTRICAL",
    "OTHER",
  ],
  { error: "Please choose a category" },
);

export const createRequestSchema = z
  .object({
    title: z
      .string()
      .trim()
      .min(1, "Title is required")
      .max(100, "Title cannot exceed 100 characters"),
      

    city: z
      .string()
      .trim()
      .min(1, "City is required")
      .max(100, "City cannot exceed 100 characters"),

    category: categorySchema, 

    budget: z
      .number({ error: "Budget must be a number" })
      .positive("Budget must be greater than zero")
      .max(9999999999.99, "Budget exceeds the maximum allowed amount")
      .multipleOf(0.01, "Budget can have at most 2 decimal places"),

    customCategory: z
      .string()
      .trim()
      .max(100, "Custom category cannot exceed 100 characters")
      .optional(),
  })
  .superRefine((data, ctx) => {
    // OTHER needs a custom category
    if (data.category === "OTHER" && !data.customCategory) {
      ctx.addIssue({
        code: "custom",
        path: ["customCategory"],
        message: "Please specify your service category",
      });
    }

    // Any other category must not have one
    if (data.category !== "OTHER" && data.customCategory !== undefined) {
      ctx.addIssue({
        code: "custom",
        path: ["customCategory"],
        message: "Custom category is only allowed when category is OTHER",
      });
    }
  });