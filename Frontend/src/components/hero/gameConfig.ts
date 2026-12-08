export type Actor = "player" | "cpu";

export const FINAL_CELL = 25;

/** start cell -> destination cell. Higher = ladder, lower = snake. */
export const SNAKES_AND_LADDERS: Record<number, number> = {
  3: 15,
  6: 14,
  11: 22,
  17: 7,
  19: 9,
  24: 12,
};

/** Which of the 9 grid slots (1-9, row-major) hold a pip for each face. */
export const DICE_PIP_LAYOUT: Record<number, number[]> = {
  1: [5],
  2: [1, 9],
  3: [1, 5, 9],
  4: [1, 3, 7, 9],
  5: [1, 3, 5, 7, 9],
  6: [1, 3, 4, 6, 7, 9],
};

export function getCellType(cell: number) {
  const destination = SNAKES_AND_LADDERS[cell] ?? cell;
  return { destination, isLadder: destination > cell, isSnake: destination < cell };
}
