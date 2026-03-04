import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

// Supabase 환경변수가 없을 경우 null 반환 (연결 전까지 기능 비활성화)
export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

export type Proposal = {
  id: string;
  url: string;
  title: string;
  proposal_markdown: string;
  prompt_used: string;
  created_at: string;
};

export type PromptTemplate = {
  id: string;
  name: string;
  template_text: string;
  is_default: boolean;
  created_at: string;
};

// 제안서 저장
export async function saveProposal(data: {
  url: string;
  title: string;
  proposal_markdown: string;
  prompt_used: string;
}): Promise<Proposal | null> {
  if (!supabase) return null;

  const { data: result, error } = await supabase
    .from("proposals")
    .insert(data)
    .select()
    .single();

  if (error) {
    console.error("Supabase save error:", error);
    return null;
  }
  return result;
}

// 최근 제안서 목록 조회
export async function getRecentProposals(limit = 10): Promise<Proposal[]> {
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("proposals")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) {
    console.error("Supabase fetch error:", error);
    return [];
  }
  return data || [];
}

// 프롬프트 템플릿 저장
export async function savePromptTemplate(data: {
  name: string;
  template_text: string;
}): Promise<PromptTemplate | null> {
  if (!supabase) return null;

  const { data: result, error } = await supabase
    .from("prompt_templates")
    .insert(data)
    .select()
    .single();

  if (error) {
    console.error("Supabase save template error:", error);
    return null;
  }
  return result;
}
