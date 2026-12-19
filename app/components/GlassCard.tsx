import type { CSSProperties, ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}

export function GlassCard({ children, className = "", style }: GlassCardProps) {
  return (
    <div
      className={`border border-white/[0.12] bg-zinc-950/55 shadow-2xl backdrop-blur-2xl ${className}`}
      style={style}
    >
      {children}
    </div>
  );
}
