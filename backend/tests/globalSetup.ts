import { execSync } from "node:child_process";

// Runs once before the tests: creates or updates the tables in the test database
export default function setup() {
  execSync("npx prisma migrate deploy", {
    env: { ...process.env, DATABASE_URL: process.env.TEST_DATABASE_URL },
    stdio: "inherit",
  });
}
