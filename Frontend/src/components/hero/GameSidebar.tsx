import { motion } from "motion/react";
import DiceCard from "./DiceCard";
import ScoreCard from "./ScoreCard";
import TurnStatus from "./TurnStatus";
import type { SnakeLadderGame } from "./useSnakeLadderGame";

/** Left column: dice, scores, whose turn, and the roll / replay button. */
export default function GameSidebar({ game }: { game: SnakeLadderGame }) {
  const { diceValue, playerPosition, playerMoves, cpuPosition, cpuMoves, turn, winner, isRolling } = game;

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.15 }}
      className="lg:col-span-2 flex flex-col justify-between gap-4"
    >
      <DiceCard value={diceValue} />
      <ScoreCard
        playerPosition={playerPosition}
        playerMoves={playerMoves}
        cpuPosition={cpuPosition}
        cpuMoves={cpuMoves}
      />
      <TurnStatus turn={turn} isOver={Boolean(winner)} />

      {winner ? (
        <button
          onClick={game.resetGame}
          className="w-full rounded-2xl bg-gradient-to-r from-cyber-lime to-cyber-cyan px-6 py-3 font-semibold text-on-accent shadow-lg transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
        >
          Play Again
        </button>
      ) : (
        <button
          onClick={game.rollForPlayer}
          disabled={turn !== "player" || isRolling}
          className="w-full rounded-2xl bg-gradient-to-r from-cyber-cyan to-cyber-purple px-6 py-3 font-semibold text-on-accent shadow-neon-cyan transition-all duration-300 hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
        >
          {turn === "player" ? (isRolling ? "Rolling…" : "Roll Dice") : "Wait for CPU"}
        </button>
      )}
    </motion.div>
  );
}
