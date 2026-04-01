import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    // Port 5432 (DIRECT_URL) is required for db push / migrate / seed commands to avoid PGBouncer issues
    url: process.env["DIRECT_URL"],
  },
});
