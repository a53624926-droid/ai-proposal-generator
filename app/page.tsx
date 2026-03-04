"use client";

import { useState } from "react";
import Header from "@/components/Header";
import UrlInputSection from "@/components/UrlInputSection";
import ProposalViewer from "@/components/ProposalViewer";
import PromptEditor, { DEFAULT_PROMPT } from "@/components/PromptEditor";

export default function Home() {
  const [proposal, setProposal] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [sourceUrl, setSourceUrl] = useState("");
  const [pageTitle, setPageTitle] = useState("");
  const [customPrompt, setCustomPrompt] = useState(DEFAULT_PROMPT);

  const handleGenerate = async (url: string, scrapedContent: string, title?: string) => {
    setSourceUrl(url);
    setPageTitle(title || "");
    setProposal("");
    setIsGenerating(true);
    setIsStreaming(true);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: scrapedContent, url, prompt: customPrompt }),
      });

      if (!res.ok || !res.body) {
        setProposal("제안서 생성에 실패했습니다. 다시 시도해 주세요.");
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let accumulated = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split("\n");

        for (const line of lines) {
          if (line.startsWith("data: ")) {
            const data = line.slice(6).trim();
            if (data === "[DONE]") continue;
            try {
              const parsed = JSON.parse(data);
              const delta = parsed.choices?.[0]?.delta?.content || "";
              accumulated += delta;
              setProposal(accumulated);
            } catch {
              // JSON 파싱 실패 무시
            }
          }
        }
      }
    } catch {
      setProposal("오류가 발생했습니다. 다시 시도해 주세요.");
    } finally {
      setIsGenerating(false);
      setIsStreaming(false);
    }
  };

  return (
    <div className="min-h-screen">
      <Header />

      <main className="max-w-6xl mx-auto px-6 py-12">
        {/* 히어로 섹션 */}
        <div className="mb-12 text-center">
          <div className="inline-block mb-4">
            <span className="font-pixel text-[8px] text-pixel-purple border border-pixel-purple px-3 py-1 tracking-widest">
              AI POWERED
            </span>
          </div>
          <h1 className="font-pixel text-pixel-violet text-2xl md:text-3xl mb-4 leading-relaxed">
            Proposal.
          </h1>
          <p className="text-slate-400 font-mono text-sm max-w-lg mx-auto leading-relaxed">
            URL을 입력하면 AI가 페이지를 분석하여
            <br />
            <span className="text-pixel-lavender">전문적인 제안서</span>를 자동으로 생성합니다.
          </p>
        </div>

        {/* 컨트롤 바 */}
        <div className="flex justify-end mb-4">
          <PromptEditor onPromptChange={setCustomPrompt} currentPrompt={customPrompt} />
        </div>

        {/* URL 입력 */}
        <div className="mb-8">
          <UrlInputSection onGenerate={handleGenerate} isGenerating={isGenerating} />
        </div>

        {/* 제안서 출력 */}
        {(proposal || isStreaming) && (
          <ProposalViewer
            proposal={proposal}
            isStreaming={isStreaming}
            sourceUrl={sourceUrl}
            pageTitle={pageTitle}
            promptUsed={customPrompt}
          />
        )}

        {/* 빈 상태 힌트 */}
        {!proposal && !isStreaming && (
          <div className="flex flex-col items-center justify-center py-20 gap-6 opacity-30">
            <div className="grid grid-cols-4 gap-2">
              {[1,0,1,0, 0,1,1,0, 1,0,0,1, 0,1,0,1].map((v, i) => (
                <div
                  key={i}
                  className="w-4 h-4 bg-pixel-purple"
                  style={{
                    opacity: v ? 1 : 0.3,
                    imageRendering: "pixelated",
                  }}
                />
              ))}
            </div>
            <p className="font-pixel text-[8px] text-slate-500 tracking-widest">
              WAITING FOR URL INPUT...
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
