import "dotenv/config";
import { prisma } from "../src/db.js";
import type { Prisma } from "../src/generated/prisma/client.js";

type SampleRequest = Prisma.RequestCreateManyInput & {
  quotes: { vendorName: string; amount: number }[];
};

const HOUR_IN_MS = 60 * 60 * 1000;

// Newest first, and each title must be different.
// IT_SERVICES is left out on purpose, to show the empty filter message.
const sampleRequests: SampleRequest[] = [
  {
    title: "Fix AC",
    category: "ELECTRICAL",
    budget: 300,
    city: "Dubai",
    quotes: [
      { vendorName: "Sample Cooling Co", amount: 250 },
      { vendorName: "Sample Home Repairs", amount: 280 },
      { vendorName: "Sample Electric", amount: 320 },
    ],
  },
  {
    title: "Repair a leaking kitchen sink",
    category: "PLUMBING",
    budget: 180.5,
    city: "Sharjah",
    quotes: [{ vendorName: "Sample Plumbing", amount: 175.25 }],
  },
  {
    title: "Deep clean a two-bedroom flat",
    category: "CLEANING",
    budget: 450,
    city: "Abu Dhabi",
    quotes: [
      { vendorName: "Sample Cleaners", amount: 399 },
      { vendorName: "Sample Maids", amount: 420 },
      { vendorName: "Sample Shine", amount: 435.5 },
      { vendorName: "Sample Home Care", amount: 480 },
    ],
  },
  {
    title: "Look after a villa pool",
    category: "OTHER",
    customCategory: "Pool maintenance",
    budget: 600,
    city: "Dubai",
    quotes: [
      { vendorName: "Sample Pools", amount: 550 },
      { vendorName: "Sample Villa Care", amount: 640 },
    ],
  },
  {
    title: "Move a one-bedroom flat to Ajman",
    category: "MOVING_RELOCATION",
    budget: 1200,
    city: "Dubai",
    quotes: [
      { vendorName: "Sample Movers", amount: 1100 },
      { vendorName: "Sample Relocation", amount: 1350 },
    ],
  },
  {
    title: "Paint the living room",
    category: "HOME_IMPROVEMENT",
    budget: 850.75,
    city: "Ajman",
    quotes: [{ vendorName: "Sample Painters", amount: 800 }],
  },
  {
    title: "Install a water heater",
    category: "PLUMBING",
    budget: 500,
    city: "Dubai",
    quotes: [],
  },
  {
    title: "Add three wall sockets",
    category: "ELECTRICAL",
    budget: 220,
    city: "Al Ain",
    quotes: [],
  },
];

async function seed() {
  const now = Date.now();

  // One transaction: if any step fails, the old rows are kept
  await prisma.$transaction(async (tx) => {
    await tx.request.deleteMany(); // also deletes their quotes (onDelete: Cascade)

    const savedRequests = await tx.request.createManyAndReturn({
      data: sampleRequests.map(({ quotes: _quotes, ...request }, index) => ({
        ...request,
        // One hour apart, so "newest first" always gives the same order
        createdAt: new Date(now - index * HOUR_IN_MS),
      })),
    });

    // Each quote needs the id that the database gave its request
    const idByTitle = new Map(savedRequests.map(({ id, title }) => [title, id]));

    await tx.quote.createMany({
      data: sampleRequests.flatMap(({ title, quotes }) =>
        quotes.map((quote) => ({ ...quote, requestId: idByTitle.get(title)! })),
      ),
    });
  }, { maxWait: 20_000 }); // a sleeping Neon database needs a few seconds to wake up

  console.log(`Added ${sampleRequests.length} sample requests`);
}

try {
  await seed();
} finally {
  await prisma.$disconnect();
}
