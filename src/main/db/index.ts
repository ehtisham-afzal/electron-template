import "dotenv/config";
import { drizzle } from "drizzle-orm/libsql/node";

const dbFileName = process.env.VITE_DB_FILE_NAME;
const tursoAuthToken = process.env.VITE_TURSO_AUTH_TOKEN;
const tursoDatabaseUrl = process.env.VITE_TURSO_DATABASE_URL;

if (!dbFileName) {
  throw new Error("Missing required env var: VITE_DB_FILE_NAME");
}

if (!tursoAuthToken) {
  throw new Error("Missing required env var: VITE_TURSO_AUTH_TOKEN");
}

if (!tursoDatabaseUrl) {
  throw new Error("Missing required env var: VITE_TURSO_DATABASE_URL");
}

let initPromise: Promise<void> | null = null;

// You can specify any property from the libsql connection options
export const db = drizzle({
  connection: {
    url: dbFileName,
    authToken: tursoAuthToken,
    // syncInterval: 10,
    syncUrl: tursoDatabaseUrl,
    offline: true, // Optional: Enable offline mode (default: false)
  },
});

export const initDatabase = (): Promise<void> => {
  if (initPromise) {
    return initPromise;
  }

  initPromise = (async () => {
    await db.$client.sync();
  })();

  return initPromise;
};
