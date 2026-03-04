import { NextResponse } from "next/server";
import { getRecentProposals } from "@/lib/supabase";

export async function GET() {
  const proposals = await getRecentProposals(10);
  return NextResponse.json({ proposals });
}
