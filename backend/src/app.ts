import express from "express";
import cors from "cors";
import { requestRouter } from "./requests/request.routes";
import { errorHandler } from "./middleware/errorHandler";

export const app = express();

app.use(cors({ origin: process.env.WEB_ORIGIN }));
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/requests", requestRouter);
app.use(errorHandler);