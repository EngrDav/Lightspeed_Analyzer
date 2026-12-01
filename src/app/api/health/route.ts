import { db } from "@/db";
import { sql } from "drizzle-orm";

export const dynamic = "force-dynamic";
export const maxDuration = 15;

export async function GET() {
  // The core analyzer does not require the database (persistence is optional and
  // wraps its writes in try/catch). Report process health as OK and surface the
  // database status separately so the deployment never looks down when the
  // optional Postgres connection string is not configured.
  if (!process.env.DATABASE_URL) {
    return Response.json({ ok: true, db: false, note: "DATABASE_URL not configured — persistence disabled" });
  }

  try {
    await db.execute(sql`select 1`);
    return Response.json({ ok: true, db: true });
  } catch {
    return Response.json({ ok: true, db: false, note: "Database unreachable — live analysis still available" });
  }
}
