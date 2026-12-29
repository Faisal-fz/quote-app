import express from "express";
import cors from "cors";

export const app = express();

app.use(cors({ origin: process.env.WEB_ORIGIN })); // which website may call us
app.use(express.json());                           // turns JSON into req.body

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});