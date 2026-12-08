import GlassCard from "../ui/GlassCard";
import type { Actor } from "./gameConfig";

export default function TurnStatus({ turn, isOver }: { turn: Actor; isOver: boolean }) {
  const style = isOver
    ? "bg-red-500/20 border-red-500/50 text-red-400"
    : turn === "player"
      ? "bg-cyber-cyan/10 border-cyber-cyan/50 text-cyber-cyan shadow-neon-cyan"
      : "bg-cyber-purple/10 border-cyber-purple/50 text-cyber-purple shadow-neon-purple";

  return (
    <GlassCard className="p-4">
      <p className="text-[10px] uppercase tracking-[0.35em] text-text-secondary">Current Turn</p>
      <span className={`mt-3 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold ${style}`}>
        {isOver ? "Game Over" : turn === "player" ? "Your Move" : "CPU Move"}
      </span>
    </GlassCard>
  );
}
