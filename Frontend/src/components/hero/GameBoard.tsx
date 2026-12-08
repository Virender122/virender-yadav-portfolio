import { motion } from "motion/react";
import BoardCell from "./BoardCell";
import Celebration from "./Celebration";
import { FINAL_CELL } from "./gameConfig";
import type { SnakeLadderGame } from "./useSnakeLadderGame";

/** Center column: the tilted 5x5 board and the live match message. */
export default function GameBoard({ game }: { game: SnakeLadderGame }) {
  const { playerPosition, cpuPosition, winner, gameMessage, showCelebration } = game;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-md transition-all duration-300 hover:border-cyber-purple/30 sm:p-8 lg:col-span-5"
    >
      {showCelebration && <Celebration />}

      <div className="glass-grid absolute inset-0 pointer-events-none" />
      <div className="absolute -bottom-12 -left-12 h-48 w-48 rounded-full bg-cyber-purple/10 blur-[80px] pointer-events-none" />

      <div className="relative z-10 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-text-secondary/70">Snake & Ladder Arena</p>
            <h3 className="mt-2 font-display text-lg font-semibold text-white sm:text-xl">Live match</h3>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-cyber-cyan/10 px-3 py-2 text-xs font-semibold text-cyber-cyan">
            {winner ? "🏆" : "⚡"}
          </span>
        </div>

        <div className="board-viewport mx-auto w-full rounded-[36px] border border-white/10 bg-cyber-bg-secondary/80 p-4 shadow-[0_35px_90px_rgba(0,0,0,0.35)]">
          <div className="board-card relative overflow-hidden rounded-[32px] border border-white/10 bg-cyber-bg-primary shadow-[0_28px_60px_rgba(0,0,0,0.35)]">
            <div className="board-surface absolute inset-0" />
            <div className="absolute inset-0">
              <div className="board-overlay-ladder" />
              <div className="board-overlay-snake" />
              <div className="board-overlay-snake board-overlay-snake--small" />
            </div>

            <div className="board-grid relative z-10 grid h-[360px] grid-cols-5 gap-2 p-4">
              {Array.from({ length: FINAL_CELL }, (_, i) => {
                const cell = FINAL_CELL - i;
                return (
                  <BoardCell key={cell} cell={cell} hasPlayer={playerPosition === cell} hasCpu={cpuPosition === cell} />
                );
              })}
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-white/5 bg-cyber-bg-secondary/90 px-4 py-3 text-sm">
          <span className="font-medium text-white">{winner ? `🎉 ${winner} won the match!` : gameMessage}</span>
        </div>
      </div>
    </motion.div>
  );
}
