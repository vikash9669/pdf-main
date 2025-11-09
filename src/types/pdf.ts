export interface WordPosition {
  text: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface PageData {
  pageNumber: number;
  canvas: HTMLCanvasElement;
  words: WordPosition[];
  isOCR: boolean;
}

export interface SpeechState {
  isPlaying: boolean;
  isPaused: boolean;
  currentWordIndex: number;
  currentPageIndex: number;
}

export interface Voice {
  name: string;
  lang: string;
  voiceURI: string;
}
