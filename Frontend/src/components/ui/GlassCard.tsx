import type { HTMLAttributes, ReactNode } from "react";

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  /** Faint 24px grid texture behind the content. */
  grid?: boolean;
}

/** The frosted panel used across the hero. */
export default function GlassCard({ children, grid = true, className = "", ...rest }: GlassCardProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-2xl backdrop-blur-md ${className}`}
      {...rest}
    >
      {grid && <div className="glass-grid absolute inset-0 pointer-events-none" />}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
