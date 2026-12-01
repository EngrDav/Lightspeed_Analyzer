import { NextResponse } from "next/server";
import { getAnalysisById } from "@/lib/report-record";

export const dynamic = "force-dynamic";

export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  try {
    const result = await getAnalysisById(id);
    if (!result) return NextResponse.json({ error: "Report not found." }, { status: 404 });
    return NextResponse.json(result);
  } catch (error) {
    console.error("report fetch failed", error);
    return NextResponse.json({ error: "Unable to load this report." }, { status: 500 });
  }
}
