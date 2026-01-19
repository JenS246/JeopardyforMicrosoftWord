export interface Clue {
  id: string;
  value: number;
  question: string; // This is the "answer" in Jeopardy terms (the text shown on the card)
  answer: string;   // This is the "question" users must ask (e.g., "What is...")
  isDailyDouble?: boolean;
}

export interface Category {
  id: string;
  title: string;
  clues: Clue[];
}

export interface GameState {
  score: number;
  answeredClueIds: string[];
  currentScreen: 'INTRO' | 'BOARD' | 'CLUE' | 'END';
  activeClue: Clue | null;
  activeCategoryTitle: string | null;
}