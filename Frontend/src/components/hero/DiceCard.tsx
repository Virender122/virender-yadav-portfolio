import GlassCard from "../ui/GlassCard";
import { DICE_PIP_LAYOUT } from "./gameConfig";

export default function DiceCard({ value }: { value: number }) {
  return (
    <GlassCard className="p-5">
      <div className="text-center">
        <p className="text-[10px] uppercase tracking-[0.35em] text-text-secondary/70">Dice Roll</p>
        <div className="mx-auto mt-4 flex h-[90px] w-[90px] items-center justify-center rounded-[24px] bg-gradient-to-br from-cyber-cyan/20 via-white/10 to-cyber-purple/10 shadow-[0_20px_60px_rgba(0,245,255,0.18)]">
          <div className="dice-3d">
            <div className="dice-face dice-front">
              <div className="dice-value">{value}</div>
              {DICE_PIP_LAYOUT[value].map((slot) => (
                <span key={slot} className={`dice-pip dice-pip-${slot}`} />
              ))}
            </div>
            <div className="dice-face dice-right" />
            <div className="dice-face dice-top" />
          </div>
        </div>
        <p className="mt-4 text-2xl font-bold text-white">{value}</p>
      </div>
    </GlassCard>
  );
}
