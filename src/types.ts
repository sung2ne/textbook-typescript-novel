// 하나의 질문을 표현하는 타입
export interface Question {
  id: number;
  text: string;
  choices: string[];   // 4개의 선택지
  answerIndex: number; // 정답 선택지의 인덱스 (0~3)
}

// 퀴즈 진행 상태를 표현하는 타입
export interface QuizState {
  questions: Question[];
  currentIndex: number;          // 현재 몇 번째 질문인지
  selectedAnswers: (number | null)[]; // 각 질문에서 선택한 인덱스
  phase: QuizPhase;              // 현재 단계
}

// 퀴즈의 단계를 나타내는 판별 유니온
export type QuizPhase =
  | { kind: "playing"; }          // 문제 풀이 중
  | { kind: "answered"; correct: boolean; } // 답변 직후 (정답/오답 표시)
  | { kind: "finished"; score: number; total: number; }; // 완료 후 결과

// 결과 화면에 필요한 요약 정보
export interface QuizResult {
  score: number;
  total: number;
  percentage: number;
  grade: "excellent" | "good" | "average" | "poor";
}
