import GlassCard from "../ui/GlassCard";

interface ScoreCardProps {
  playerPosition: number;
  playerMoves: number;
  cpuPosition: number;
  cpuMoves: number;
}

function ScoreRow({ label, position, moves }: { label: string; position: number; moves: number }) {
  return (
    <div>
      <p className="text-[10px] uppercase tracking-[0.35em] text-text-secondary">{label}</p>
      <p className="mt-2 text-3xl font-semibold text-white">{position}</p>
      <p className="text-xs text-white/70">Moves: {moves}</p>
    </div>
  );
}

export default function ScoreCard({ playerPosition, playerMoves, cpuPosition, cpuMoves }: ScoreCardProps) {
  return (
    <GlassCard className="p-5">
      <div className="space-y-3">
        <ScoreRow label="Your Position" position={playerPosition} moves={playerMoves} />
        <div className="border-t border-white/10 pt-3">
          <ScoreRow label="CPU Position" position={cpuPosition} moves={cpuMoves} />
        </div>
      </div>
    </GlassCard>
  );
}
