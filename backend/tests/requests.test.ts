import request from "supertest";
import { afterAll, beforeEach, expect, test } from "vitest";
import { app } from "../src/app.js";
import { prisma } from "../src/db.js";

beforeEach(async () => {
  await prisma.request.deleteMany(); // also deletes quotes (onDelete: Cascade)
});

afterAll(async () => {
  await prisma.$disconnect();
});

test("a valid request is saved and starts with 0 quotes", async () => {
  const response = await request(app).post("/requests").send({
    title: "Fix AC",
    category: "ELECTRICAL",
    budget: 300.5,
    city: "Dubai",
  });

  expect(response.status).toBe(201);
  expect(response.body.data).toMatchObject({
    title: "Fix AC",
    category: "ELECTRICAL",
    customCategory: null,
    budget: "300.5",
    city: "Dubai",
    quoteCount: 0,
  });

  const saved = await prisma.request.findUnique({
    where: { id: response.body.data.id },
  });
  expect(saved?.title).toBe("Fix AC");
});

test("wrong input returns every error and saves nothing", async () => {
  const response = await request(app).post("/requests").send({
    title: "",
    category: "ELECTRICAL",
    budget: -50,
    city: "Dubai",
  });

  expect(response.status).toBe(400);
  expect(response.body.errors).toEqual({
    title: "Title is required",
    budget: "Budget must be greater than zero",
  });
  expect(await prisma.request.count()).toBe(0);
});

test("the category filter returns only that category with its quote count", async () => {
  await prisma.request.create({
    data: {
      title: "Fix sink",
      category: "PLUMBING",
      budget: 200,
      city: "Dubai",
      quotes: {
        create: [
          { vendorName: "Vendor A", amount: 150 },
          { vendorName: "Vendor B", amount: 180 },
        ],
      },
    },
  });
  await prisma.request.create({
    data: {
      title: "Clean flat",
      category: "CLEANING",
      budget: 400,
      city: "Sharjah",
      quotes: { create: [{ vendorName: "Vendor C", amount: 350 }] },
    },
  });

  const response = await request(app).get("/requests?category=PLUMBING");

  expect(response.status).toBe(200);
  expect(response.body.data).toHaveLength(1);
  expect(response.body.data[0]).toMatchObject({
    title: "Fix sink",
    category: "PLUMBING",
    quoteCount: 2,
  });
});
