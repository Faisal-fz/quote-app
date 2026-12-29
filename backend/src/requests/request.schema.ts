import { z } from "zod";
import { ServiceCategory } from "../generated/prisma/enums.js";

// The list of categories comes from schema.prisma, so it is written only once
export const categorySchema = z.enum(ServiceCategory, {
  error: "Please choose a category",
});

export const createRequestSchema = z
  .object({
    title: z
      .string({ error: "Title is required" }) // missing or not text
      .trim()
      .min(1, "Title is required") // empty or only spaces
      .max(100, "Title cannot exceed 100 characters"),

    city: z
      .string({ error: "City is required" })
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
      .string({ error: "Please specify your service category" })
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