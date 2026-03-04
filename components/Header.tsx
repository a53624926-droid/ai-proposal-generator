"use client";

export default function Header() {
  return (
    <header className="glass border-b border-[rgba(124,58,237,0.2)] sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* 로고 */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-pixel-purple flex items-center justify-center"
            style={{ imageRendering: "pixelated", boxShadow: "2px 2px 0px #4c1d95" }}>
            <span className="font-pixel text-white text-[8px]">AI</span>
          </div>
          <span className="font-pixel text-pixel-violet text-[10px] tracking-wider">
            PROP.GEN
          </span>
        </div>

        {/* 네비게이션 */}
        <nav className="flex items-center gap-6">
          <span className="text-slate-400 text-xs font-mono hover:text-pixel-violet cursor-pointer transition-colors">
            Home
          </span>
          <span className="text-slate-400 text-xs font-mono hover:text-pixel-violet cursor-pointer transition-colors">
            History
          </span>
          <span className="text-slate-400 text-xs font-mono hover:text-pixel-violet cursor-pointer transition-colors">
            Guide
          </span>
        </nav>
      </div>
    </header>
  );
}
