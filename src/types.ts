export interface Question {
  id: number;
  text: string;
  choices: string[];
  answerIndex: number;
}

export interface QuizState {
  questions: Question[];
  currentIndex: number;
  /** questions 배열과 같은 길이. 미답변은 null, 답변했으면 선택한 인덱스 */
  selectedAnswers: (number | null)[];
  phase: QuizPhase;
}

export type QuizPhase =
  | { kind: "playing" }
  | { kind: "answered"; correct: boolean }
  | { kind: "finished"; score: number; total: number };

export interface QuizResult {
  score: number;
  total: number;
  percentage: number;
  grade: "excellent" | "good" | "average" | "poor";
}

// 편의 타입 — 외부에서 쓸 일이 없는 내부 상태를 읽기 전용으로
export type ReadonlyQuizState = Readonly<QuizState>;
