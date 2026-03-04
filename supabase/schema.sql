-- AI 제안서 생성기 Supabase 스키마
-- Supabase Dashboard > SQL Editor 에서 실행하세요

-- 제안서 테이블
CREATE TABLE IF NOT EXISTS proposals (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  url TEXT NOT NULL,
  title TEXT DEFAULT '',
  proposal_markdown TEXT NOT NULL,
  prompt_used TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 프롬프트 템플릿 테이블
CREATE TABLE IF NOT EXISTS prompt_templates (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  template_text TEXT NOT NULL,
  is_default BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 인덱스
CREATE INDEX IF NOT EXISTS proposals_created_at_idx ON proposals (created_at DESC);
CREATE INDEX IF NOT EXISTS prompt_templates_is_default_idx ON prompt_templates (is_default);

-- RLS (Row Level Security) - 공개 읽기/쓰기 (회원가입 없음)
ALTER TABLE proposals ENABLE ROW LEVEL SECURITY;
ALTER TABLE prompt_templates ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read proposals" ON proposals FOR SELECT USING (true);
CREATE POLICY "Public insert proposals" ON proposals FOR INSERT WITH CHECK (true);

CREATE POLICY "Public read templates" ON prompt_templates FOR SELECT USING (true);
CREATE POLICY "Public insert templates" ON prompt_templates FOR INSERT WITH CHECK (true);
CREATE POLICY "Public update templates" ON prompt_templates FOR UPDATE USING (true);
