import type { Question, QuizState, QuizResult, ReadonlyQuizState } from "./types";
import { createInitialState } from "./data";

export class QuizEngine {
  private state: QuizState;

  constructor() {
    this.state = createInitialState();
  }

  getState(): ReadonlyQuizState {
    return this.state;
  }

  getCurrentQuestion(): Question | null {
    const { questions, currentIndex } = this.state;
    if (currentIndex >= questions.length) return null;
    return questions[currentIndex];
  }

  selectAnswer(selectedIndex: number): boolean {
    const question = this.getCurrentQuestion();
    if (!question) return false;
    if (this.state.phase.kind !== "playing") return false;

    // 유효한 선택지 범위 검사
    if (selectedIndex < 0 || selectedIndex >= question.choices.length) {
      return false;
    }

    const isCorrect = question.answerIndex === selectedIndex;
    const newSelectedAnswers = [...this.state.selectedAnswers];
    newSelectedAnswers[this.state.currentIndex] = selectedIndex;

    this.state = {
      ...this.state,
      selectedAnswers: newSelectedAnswers,
      phase: { kind: "answered", correct: isCorrect }
    };

    return isCorrect;
  }

  nextQuestion(): void {
    if (this.state.phase.kind !== "answered") return;

    const nextIndex = this.state.currentIndex + 1;
    const isFinished = nextIndex >= this.state.questions.length;

    if (isFinished) {
      const score = this.calculateScore();
      this.state = {
        ...this.state,
        currentIndex: nextIndex,
        phase: { kind: "finished", score, total: this.state.questions.length }
      };
    } else {
      this.state = {
        ...this.state,
        currentIndex: nextIndex,
        phase: { kind: "playing" }
      };
    }
  }

  private calculateScore(): number {
    return this.state.questions.reduce((score, question, index) => {
      const selected = this.state.selectedAnswers[index];
      return selected === question.answerIndex ? score + 1 : score;
    }, 0);
  }

  getResult(): QuizResult | null {
    const { phase, questions } = this.state;
    if (phase.kind !== "finished") return null;

    const { score, total } = phase;
    const percentage = Math.round((score / total) * 100);
    const grade = this.calculateGrade(percentage);

    return { score, total, percentage, grade };
  }

  private calculateGrade(percentage: number): QuizResult["grade"] {
    if (percentage >= 90) return "excellent";
    if (percentage >= 70) return "good";
    if (percentage >= 50) return "average";
    return "poor";
  }

  reset(): void {
    this.state = createInitialState();
  }
}
