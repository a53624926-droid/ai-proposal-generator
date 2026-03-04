import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  strong?: boolean;
}

export default function GlassCard({ children, className = "", strong = false }: GlassCardProps) {
  return (
    <div className={`${strong ? "glass-strong" : "glass"} rounded-none ${className}`}
      style={{ boxShadow: "0 8px 32px rgba(124, 58, 237, 0.1)" }}>
      {children}
    </div>
  );
}
