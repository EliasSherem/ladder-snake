
export type Coordinates = {
  x: number;
  y: number;
};

export enum Direction {
  UP,
  DOWN,
  LEFT,
  RIGHT,
}

export enum CellType {
  EMPTY,
  SNAKE,
  SNAKE_HEAD,
  FOOD,
  LADDER,
}

export type GameState = 'idle' | 'playing' | 'gameOver';

export type Floor = 1 | 2;
