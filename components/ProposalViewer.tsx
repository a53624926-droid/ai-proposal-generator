"use client";

import { useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import GlassCard from "./GlassCard";
import PixelButton from "./PixelButton";

interface ProposalViewerProps {
  proposal: string;
  isStreaming: boolean;
  sourceUrl: string;
  pageTitle?: string;
  promptUsed: string;
}

export default function ProposalViewer({
  proposal,
  isStreaming,
  sourceUrl,
  pageTitle = "",
  promptUsed,
}: ProposalViewerProps) {
  const savedRef = useRef(false);

  // 스트리밍 완료 후 자동 저장
  useEffect(() => {
    if (!isStreaming && proposal && !savedRef.current) {
      savedRef.current = true;
      fetch("/api/save-proposal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url: sourceUrl,
          title: pageTitle,
          proposal_markdown: proposal,
          prompt_used: promptUsed,
        }),
      }).catch(() => {/* 저장 실패는 조용히 무시 */});
    }
    // 새 proposal이 시작되면 저장 플래그 리셋
    if (isStreaming) {
      savedRef.current = false;
    }
  }, [isStreaming, proposal, sourceUrl, pageTitle, promptUsed]);

  const handleCopy = () => {
    navigator.clipboard.writeText(proposal);
  };

  const handleDownload = () => {
    const blob = new Blob([proposal], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "proposal.md";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <GlassCard className="p-8" strong>
      {/* 헤더 */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-pixel text-pixel-violet text-[11px] mb-1 tracking-wider">
            PROPOSAL OUTPUT
          </h2>
          <p className="text-slate-500 text-[10px] font-mono truncate max-w-xs">
            ← {sourceUrl}
          </p>
        </div>
        {!isStreaming && proposal && (
          <div className="flex gap-2">
            <PixelButton variant="outline" size="sm" onClick={handleCopy}>
              COPY
            </PixelButton>
            <PixelButton size="sm" onClick={handleDownload}>
              SAVE .MD
            </PixelButton>
          </div>
        )}
      </div>

      {/* 스트리밍 인디케이터 */}
      {isStreaming && (
        <div className="flex items-center gap-3 mb-4 text-pixel-violet font-pixel text-[8px]">
          <div className="flex gap-1">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="w-2 h-2 bg-pixel-purple animate-bounce"
                style={{ animationDelay: `${i * 0.15}s`, imageRendering: "pixelated" }}
              />
            ))}
          </div>
          GENERATING...
        </div>
      )}

      {/* 마크다운 렌더링 */}
      <div className="proposal-content max-h-[600px] overflow-y-auto pr-2">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {proposal}
        </ReactMarkdown>
        {isStreaming && <span className="pixel-cursor" />}
      </div>

      {/* 저장 완료 표시 */}
      {!isStreaming && proposal && (
        <div className="mt-4 pt-4 border-t border-[rgba(124,58,237,0.15)]">
          <span className="text-[10px] font-mono text-slate-500">
            ✓ Supabase 연결 시 자동 저장됩니다
          </span>
        </div>
      )}
    </GlassCard>
  );
}
