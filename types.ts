
export type GameMode = 'FRUIT' | 'COLOR' | 'ANIMAL' | 'JOB' | 'HOUSE' | 'ENGLISH' | 'VIETNAMESE';

export interface GameItem {
  id: string;
  nameVi: string;
  nameEn: string;
  imageUrl: string;
  color: string; // Tailwind bg color class for styling borders/shadows
}

export enum GameState {
  MENU,
  ENGLISH_MENU, // State for selecting category in English game
  VIETNAMESE_MENU, // State for selecting sub-mode in Vietnamese game
  START,
  PLAYING,
  LEVEL_COMPLETE,
  GAME_COMPLETE,
  GAMEOVER
}

export interface DropResult {
  isCorrect: boolean;
  itemId: string;
}

export type FeedbackType = 'correct' | 'incorrect' | null;
