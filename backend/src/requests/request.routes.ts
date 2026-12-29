import { Router } from "express";
import { prisma } from "../db.js";
import { toFieldErrors } from "./fieldErrors.js";
import { categorySchema, createRequestSchema } from "./request.schema.js";

export const requestRouter = Router();

requestRouter.post("/", async (req, res) => {
  const result = createRequestSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: toFieldErrors(result.error),
    });
  }

  const request = await prisma.request.create({ data: result.data });

  return res.status(201).json({
    success: true,
    message: "Request created successfully",
    data: { ...request, quoteCount: 0 },
  });
});

requestRouter.get("/", async (req, res) => {
  const result = categorySchema.optional().safeParse(req.query.category);

  if (!result.success) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: { category: "Invalid category" },
    });
  }

  const requests = await prisma.request.findMany({
    where: { category: result.data }, // undefined = no filter
    orderBy: { createdAt: "desc" }, // newest first
    include: { _count: { select: { quotes: true } } },
  });

  // Replace Prisma's _count with a flat quoteCount, same shape as POST
  const data = requests.map(({ _count, ...request }) => ({
    ...request,
    quoteCount: _count.quotes,
  }));

  return res.status(200).json({
    success: true,
    message: "Requests fetched successfully",
    data,
  });
});