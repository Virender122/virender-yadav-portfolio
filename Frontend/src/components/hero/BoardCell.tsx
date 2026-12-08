import { FINAL_CELL, getCellType } from "./gameConfig";

interface BoardCellProps {
  cell: number;
  hasPlayer: boolean;
  hasCpu: boolean;
}

export default function BoardCell({ cell, hasPlayer, hasCpu }: BoardCellProps) {
  const { isLadder, isSnake } = getCellType(cell);
  const isWin = cell === FINAL_CELL;

  return (
    <div
      className={`board-cell ${isLadder ? "board-cell--ladder" : ""} ${isSnake ? "board-cell--snake" : ""} ${isWin ? "board-cell--win" : ""}`}
    >
      <div className="flex items-center justify-between gap-1">
        <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-white/50">{cell}</span>
        {isWin && <span className="animate-bounce text-lg">🎉</span>}
        {isLadder && <span className="text-[10px] uppercase tracking-[0.2em] text-cyber-cyan">L↑</span>}
        {isSnake && <span className="text-[10px] uppercase tracking-[0.2em] text-cyber-purple">S↓</span>}
      </div>
      <div className="mt-auto flex flex-wrap justify-end gap-1">
        {hasPlayer && (
          <span className="inline-flex items-center justify-center rounded-full bg-cyber-cyan px-2 py-1 text-[10px] font-semibold text-on-accent shadow-[0_0_10px_rgba(0,245,255,0.4)]">
            YOU
          </span>
        )}
        {hasCpu && (
          <span className="inline-flex items-center justify-center rounded-full bg-cyber-purple px-2 py-1 text-[10px] font-semibold text-on-accent shadow-[0_0_10px_rgba(157,78,221,0.4)]">
            CPU
          </span>
        )}
      </div>
    </div>
  );
}
