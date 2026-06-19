import type { Question, QuizState, QuizResult } from "./types";
import { createInitialState } from "./data";

export class QuizEngine {
  private state: QuizState;

  constructor() {
    this.state = createInitialState();
  }

  // 현재 상태를 읽기 전용으로 반환 (외부에서 직접 수정 불가)
  getState(): Readonly<QuizState> {
    return this.state;
  }

  // 현재 질문 반환
  getCurrentQuestion(): Question | null {
    const { questions, currentIndex } = this.state;
    if (currentIndex >= questions.length) return null;
    return questions[currentIndex];
  }

  // 선택지 선택 — 정답 여부 판단 후 phase 변경
  selectAnswer(selectedIndex: number): boolean {
    const question = this.getCurrentQuestion();

    // 이미 답변했거나 문제가 없으면 무시
    if (!question) return false;
    if (this.state.phase.kind !== "playing") return false;

    const isCorrect = question.answerIndex === selectedIndex;

    // selectedAnswers 업데이트
    const newSelectedAnswers = [...this.state.selectedAnswers];
    newSelectedAnswers[this.state.currentIndex] = selectedIndex;

    // 상태 변경
    this.state = {
      ...this.state,
      selectedAnswers: newSelectedAnswers,
      phase: { kind: "answered", correct: isCorrect }
    };

    return isCorrect;
  }

  // 다음 질문으로 이동 (마지막 질문이면 finished로 전환)
  nextQuestion(): void {
    if (this.state.phase.kind !== "answered") return;

    const nextIndex = this.state.currentIndex + 1;
    const isFinished = nextIndex >= this.state.questions.length;

    if (isFinished) {
      const score = this.calculateScore();
      this.state = {
        ...this.state,
        currentIndex: nextIndex,
        phase: {
          kind: "finished",
          score,
          total: this.state.questions.length
        }
      };
    } else {
      this.state = {
        ...this.state,
        currentIndex: nextIndex,
        phase: { kind: "playing" }
      };
    }
  }

  // 점수 계산
  private calculateScore(): number {
    return this.state.questions.reduce((score, question, index) => {
      const selected = this.state.selectedAnswers[index];
      return selected === question.answerIndex ? score + 1 : score;
    }, 0);
  }

  // 결과 요약 반환
  getResult(): QuizResult | null {
    const { phase, questions } = this.state;
    if (phase.kind !== "finished") return null;

    const { score, total } = phase;
    const percentage = Math.round((score / total) * 100);
    const grade = this.calculateGrade(percentage);

    return { score, total, percentage, grade };
  }

  // 등급 계산
  private calculateGrade(
    percentage: number
  ): QuizResult["grade"] {
    if (percentage >= 90) return "excellent";
    if (percentage >= 70) return "good";
    if (percentage >= 50) return "average";
    return "poor";
  }

  // 퀴즈 리셋
  reset(): void {
    this.state = createInitialState();
  }
}
