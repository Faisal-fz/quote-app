import { Router } from "express";
import { prisma } from "../db";
import { createRequestSchema } from "./request.schema";

export const requestRouter = Router();

requestRouter.post("/", async (req, res) => {
  const result = createRequestSchema.safeParse(req.body);

  if (!result.success) {
    const errors: Record<string, string> = {};

    for (const issue of result.error.issues) {
      const field = String(issue.path[0]); // "title"
      if (!errors[field]) {
        errors[field] = issue.message; // errors.title = "Title is required"
      }
    }

    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors,
    });
  }

  const request = await prisma.request.create({ data: result.data });

  return res.status(201).json({
    success: true,
    message: "Request created successfully",
    data: { ...request, quoteCount: 0 },
  });
});