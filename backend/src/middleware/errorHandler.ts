import type { ErrorRequestHandler } from "express";

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err.type === "entity.parse.failed") {
    res.status(400).json({ success: false, message: "Invalid JSON" });
    return;
  }

  console.error(err);
  res.status(500).json({
    success: false,
    message: "Something went wrong, please try again",
  });
};