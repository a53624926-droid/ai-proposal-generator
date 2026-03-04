import { NextRequest, NextResponse } from "next/server";
import { saveProposal } from "@/lib/supabase";

export async function POST(req: NextRequest) {
  try {
    const { url, title, proposal_markdown, prompt_used } = await req.json();

    const result = await saveProposal({ url, title, proposal_markdown, prompt_used });

    if (!result) {
      // Supabase 미연결 상태면 조용히 무시
      return NextResponse.json({ saved: false });
    }

    return NextResponse.json({ saved: true, id: result.id });
  } catch (error) {
    console.error("Save proposal error:", error);
    return NextResponse.json({ saved: false });
  }
}
