import { NextResponse } from "next/server";
import { db } from "@/db";
import { bookings } from "@/db/schema";

export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: Request) {
  let body: {
    name?: string;
    email?: string;
    company?: string;
    phone?: string;
    website?: string;
    preferredDate?: string;
    challenge?: string;
  };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim().toLowerCase();

  if (name.length < 2) {
    return NextResponse.json({ error: "Please enter your full name." }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  try {
    await db.insert(bookings).values({
      name,
      email,
      company: (body.company ?? "").slice(0, 200) || null,
      phone: (body.phone ?? "").slice(0, 60) || null,
      website: (body.website ?? "").slice(0, 500) || null,
      preferredDate: (body.preferredDate ?? "").slice(0, 60) || null,
      challenge: (body.challenge ?? "").slice(0, 2000) || null,
    });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("booking save failed", error);
    return NextResponse.json({ error: "Could not submit your request. Please try again." }, { status: 500 });
  }
}
