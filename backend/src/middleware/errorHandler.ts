import type { ErrorRequestHandler } from "express";

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err.type === "entity.parse.failed") {
    res.status(400).json({ success: false, message: "Invalid JSON" });
    return;
  }

  // Other mistakes by the sender, such as 413 for a body that is too large
  if (err.status >= 400 && err.status < 500) {
    res.status(err.status).json({ success: false, message: "Invalid request" });
    return;
  }

  console.error(err);
  res.status(500).json({
    success: false,
    message: "Something went wrong, please try again",
  });
};