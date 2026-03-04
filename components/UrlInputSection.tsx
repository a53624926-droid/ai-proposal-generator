"use client";

import { useState } from "react";
import GlassCard from "./GlassCard";
import PixelButton from "./PixelButton";

interface UrlInputSectionProps {
  onGenerate: (url: string, scrapedContent: string, title?: string) => void;
  isGenerating: boolean;
}

export default function UrlInputSection({ onGenerate, isGenerating }: UrlInputSectionProps) {
  const [url, setUrl] = useState("");
  const [isScraping, setIsScraping] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;

    setError("");
    setIsScraping(true);

    try {
      const res = await fetch("/api/scrape", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: url.trim() }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "URL 스크래핑에 실패했습니다.");
        return;
      }

      onGenerate(url.trim(), data.content, data.title);
    } catch {
      setError("네트워크 오류가 발생했습니다.");
    } finally {
      setIsScraping(false);
    }
  };

  const isLoading = isScraping || isGenerating;

  return (
    <GlassCard className="p-8" strong>
      {/* 섹션 제목 */}
      <div className="mb-6">
        <h2 className="font-pixel text-pixel-violet text-[11px] mb-2 tracking-wider">
          URL INPUT
        </h2>
        <p className="text-slate-400 text-xs font-mono">
          분석할 페이지의 URL을 입력하면 AI가 제안서를 생성합니다
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex gap-3">
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com"
            className="input-pixel flex-1"
            disabled={isLoading}
          />
          <PixelButton
            type="submit"
            loading={isLoading}
            disabled={!url.trim()}
          >
            {isScraping ? "SCRAPING" : isGenerating ? "GENERATING" : "GO →"}
          </PixelButton>
        </div>

        {error && (
          <div className="flex items-center gap-2 text-red-400 text-xs font-mono bg-red-900/20 border border-red-500/30 p-3">
            <span className="font-pixel text-[8px]">ERR</span>
            <span>{error}</span>
          </div>
        )}
      </form>

      {/* 예시 URL 힌트 */}
      <div className="mt-4 flex flex-wrap gap-2">
        {["https://github.com/vercel/next.js", "https://supabase.com", "https://tailwindcss.com"].map((hint) => (
          <button
            key={hint}
            onClick={() => setUrl(hint)}
            className="text-[10px] font-mono text-slate-500 hover:text-pixel-violet border border-[rgba(124,58,237,0.2)] px-2 py-1 transition-colors hover:border-pixel-purple"
          >
            {hint.replace("https://", "")}
          </button>
        ))}
      </div>
    </GlassCard>
  );
}
