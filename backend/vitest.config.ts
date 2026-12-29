import "dotenv/config";
import { defineConfig } from "vitest/config";

const testDatabaseUrl = process.env.TEST_DATABASE_URL;

if (!testDatabaseUrl) {
  throw new Error("Set TEST_DATABASE_URL in backend/.env before running the tests");
}

// The tests delete every row, so never let them run on the main database
if (!new URL(testDatabaseUrl).pathname.endsWith("_test")) {
  throw new Error('The database name in TEST_DATABASE_URL must end in "_test"');
}

export default defineConfig({
  test: {
    env: { DATABASE_URL: testDatabaseUrl }, // the app under test uses the test database
    globalSetup: "tests/globalSetup.ts",
    // A free Neon database sleeps when idle and needs a few seconds to wake up
    testTimeout: 20_000,
    hookTimeout: 20_000,
  },
});
