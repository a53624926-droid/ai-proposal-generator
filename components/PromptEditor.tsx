"use client";

import { useState } from "react";
import GlassCard from "./GlassCard";
import PixelButton from "./PixelButton";

const DEFAULT_PROMPT = `당신은 전문 비즈니스 제안서 작성 AI입니다.

주어진 웹페이지 내용을 분석하여 다음 구조로 제안서를 작성하세요:

1. **프로젝트 개요** - 핵심 가치와 목적
2. **문제 정의** - 해결하려는 문제
3. **솔루션 제안** - 구체적인 접근 방법
4. **기대 효과** - 예상 결과와 이점
5. **실행 계획** - 단계별 로드맵
6. **결론** - 핵심 메시지

마크다운 형식으로 작성하고, 전문적이고 설득력 있는 톤을 유지하세요.`;

interface PromptEditorProps {
  onPromptChange: (prompt: string) => void;
  currentPrompt: string;
}

export default function PromptEditor({ onPromptChange, currentPrompt }: PromptEditorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [localPrompt, setLocalPrompt] = useState(currentPrompt);

  const handleSave = () => {
    onPromptChange(localPrompt);
    setIsOpen(false);
  };

  const handleReset = () => {
    setLocalPrompt(DEFAULT_PROMPT);
    onPromptChange(DEFAULT_PROMPT);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="text-[10px] font-pixel text-slate-400 hover:text-pixel-violet border border-[rgba(124,58,237,0.2)] px-3 py-2 transition-colors hover:border-pixel-purple hover:bg-[rgba(124,58,237,0.05)]"
      >
        EDIT PROMPT
      </button>

      {/* 모달 */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* 배경 오버레이 */}
          <div
            className="absolute inset-0 bg-navy-900/80 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />

          {/* 모달 패널 */}
          <GlassCard className="relative w-full max-w-2xl p-8 z-10" strong>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-pixel text-pixel-violet text-[11px] tracking-wider">
                PROMPT EDITOR
              </h2>
              <button
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-white font-pixel text-[8px] transition-colors"
              >
                [X]
              </button>
            </div>

            <p className="text-slate-400 text-xs font-mono mb-4">
              AI가 제안서를 생성할 때 사용할 기본 프롬프트를 수정하세요.
            </p>

            <textarea
              value={localPrompt}
              onChange={(e) => setLocalPrompt(e.target.value)}
              className="input-pixel w-full h-64 resize-none font-mono text-[13px] leading-relaxed"
              placeholder="프롬프트를 입력하세요..."
            />

            <div className="flex items-center justify-between mt-4">
              <button
                onClick={handleReset}
                className="text-[10px] font-mono text-slate-500 hover:text-slate-300 transition-colors underline"
              >
                기본값으로 초기화
              </button>
              <div className="flex gap-3">
                <PixelButton variant="outline" size="sm" onClick={() => setIsOpen(false)}>
                  CANCEL
                </PixelButton>
                <PixelButton size="sm" onClick={handleSave}>
                  SAVE
                </PixelButton>
              </div>
            </div>
          </GlassCard>
        </div>
      )}
    </>
  );
}

export { DEFAULT_PROMPT };
