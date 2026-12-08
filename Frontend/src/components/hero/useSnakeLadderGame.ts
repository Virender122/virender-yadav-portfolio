import { useEffect, useRef, useState } from "react";
import { FINAL_CELL, getCellType, type Actor } from "./gameConfig";

const START_MESSAGE = "Roll to start your climb!";
const rollDice = () => Math.floor(Math.random() * 6) + 1;

function move(current: number, roll: number) {
  const tentative = current + roll;
  if (tentative > FINAL_CELL) {
    return { next: current, label: `Need exact roll to reach ${FINAL_CELL}.` };
  }
  const { destination, isLadder, isSnake } = getCellType(tentative);
  if (isLadder) return { next: destination, label: `Climbed a ladder to ${destination}!` };
  if (isSnake) return { next: destination, label: `Slid down a snake to ${destination}!` };
  return { next: destination, label: `Moved to ${destination}.` };
}

/** All Snake & Ladder state + turn logic, kept out of the UI components. */
export function useSnakeLadderGame(playerName: string) {
  const [playerPosition, setPlayerPosition] = useState(1);
  const [cpuPosition, setCpuPosition] = useState(1);
  const [diceValue, setDiceValue] = useState(1);
  const [turn, setTurn] = useState<Actor>("player");
  const [gameMessage, setGameMessage] = useState(START_MESSAGE);
  const [isRolling, setIsRolling] = useState(false);
  const [playerMoves, setPlayerMoves] = useState(0);
  const [cpuMoves, setCpuMoves] = useState(0);
  const [winner, setWinner] = useState<string | null>(null);
  const [showCelebration, setShowCelebration] = useState(false);
  const celebrationTimer = useRef<number | undefined>(undefined);

  const resolveTurn = (actor: Actor) => {
    const roll = rollDice();
    const current = actor === "player" ? playerPosition : cpuPosition;
    const { next, label } = move(current, roll);

    setDiceValue(roll);
    setGameMessage(`${actor === "player" ? "You" : "CPU"} rolled ${roll}. ${label}`);

    if (actor === "player") {
      setPlayerPosition(next);
      setPlayerMoves((c) => c + 1);
    } else {
      setCpuPosition(next);
      setCpuMoves((c) => c + 1);
    }

    setIsRolling(false);

    if (next === FINAL_CELL) {
      setWinner(actor === "player" ? playerName : "Computer");
      setTurn("player");
      if (actor === "player") {
        setShowCelebration(true);
        celebrationTimer.current = window.setTimeout(() => setShowCelebration(false), 5000);
      }
      return;
    }

    setTurn(actor === "player" ? "cpu" : "player");
  };

  const rollForPlayer = () => {
    if (winner || isRolling || turn !== "player") return;
    setIsRolling(true);
    window.setTimeout(() => resolveTurn("player"), 300);
  };

  const resetGame = () => {
    window.clearTimeout(celebrationTimer.current);
    setPlayerPosition(1);
    setCpuPosition(1);
    setDiceValue(1);
    setTurn("player");
    setGameMessage(START_MESSAGE);
    setIsRolling(false);
    setPlayerMoves(0);
    setCpuMoves(0);
    setWinner(null);
    setShowCelebration(false);
  };

  // CPU plays automatically after a short pause.
  useEffect(() => {
    if (turn !== "cpu" || winner) return;
    const timer = window.setTimeout(() => resolveTurn("cpu"), 1200);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [turn, winner]);

  useEffect(() => () => window.clearTimeout(celebrationTimer.current), []);

  return {
    playerPosition,
    cpuPosition,
    diceValue,
    turn,
    gameMessage,
    isRolling,
    playerMoves,
    cpuMoves,
    winner,
    showCelebration,
    rollForPlayer,
    resetGame,
  };
}

export type SnakeLadderGame = ReturnType<typeof useSnakeLadderGame>;
