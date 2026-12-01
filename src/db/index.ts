import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

// Lazy database client so `next build` and Vercel deployments succeed even
// when DATABASE_URL is not set yet. API routes already treat persistence as
// best-effort (try/catch) and the /api/health endpoint reports db:false
// instead of crashing when the variable is missing.
const databaseUrl = process.env.DATABASE_URL;

const globalForDb = globalThis as typeof globalThis & {
  __arenaNextJsPostgresqlPool?: Pool;
};

function getPool(): Pool | null {
  if (!databaseUrl) return null;
  if (!globalForDb.__arenaNextJsPostgresqlPool) {
    globalForDb.__arenaNextJsPostgresqlPool = new Pool({
      connectionString: databaseUrl,
    });
  }
  return globalForDb.__arenaNextJsPostgresqlPool;
}

export const pool: Pool | null = getPool();

// `db` is null when DATABASE_URL is missing. Callers must handle null
// (all current API routes already wrap persistence in try/catch).
 // eslint-disable-next-line @typescript-eslint/no-explicit-any
export const db: any = getPool() ? drizzle(getPool() as Pool) : null;
