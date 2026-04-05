import "dotenv/config";
import process from "node:process";
import { defineConfig } from "drizzle-kit";

const tursoDatabaseUrl = process.env.VITE_TURSO_DATABASE_URL;
const tursoAuthToken = process.env.VITE_TURSO_AUTH_TOKEN;

if (!tursoDatabaseUrl) {
  throw new Error("Missing required env var: VITE_TURSO_DATABASE_URL");
}

if (!tursoAuthToken) {
  throw new Error("Missing required env var: VITE_TURSO_AUTH_TOKEN");
}

export default defineConfig({
  out: "./drizzle",
  schema: "./src/main/db/schema.ts",
  dialect: "turso",
  dbCredentials: {
    url: tursoDatabaseUrl,
    authToken: tursoAuthToken,
  },
});
