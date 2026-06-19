import { QuizEngine } from "./engine";
import type { QuizResult } from "./types";

function getElement<T extends HTMLElement>(id: string): T {
  const el = document.getElementById(id);
  if (!el) throw new Error(`요소를 찾을 수 없습니다: #${id}`);
  return el as T;
}

const quizContainer   = getElement<HTMLDivElement>("quiz-container");
const resultContainer = getElement<HTMLDivElement>("result-container");
const progressEl      = getElement<HTMLParagraphElement>("progress");
const questionTextEl  = getElement<HTMLHeadingElement>("question-text");
const choicesEl       = getElement<HTMLDivElement>("choices");
const nextBtn         = getElement<HTMLButtonElement>("next-btn");
const scoreTextEl     = getElement<HTMLParagraphElement>("score-text");
const gradeTextEl     = getElement<HTMLParagraphElement>("grade-text");
const restartBtn      = getElement<HTMLButtonElement>("restart-btn");

const engine = new QuizEngine();

function renderQuestion(): void {
  const state = engine.getState();
  const question = engine.getCurrentQuestion();
  if (!question) return;

  const total = state.questions.length;
  const current = state.currentIndex + 1;

  progressEl.textContent = `${current} / ${total}`;
  questionTextEl.textContent = question.text;

  choicesEl.innerHTML = "";
  question.choices.forEach((choice, index) => {
    const btn = document.createElement("button");
    btn.className = "choice-btn";
    btn.textContent = `${index + 1}. ${choice}`;
    btn.addEventListener("click", () => handleAnswer(index));
    choicesEl.appendChild(btn);
  });

  nextBtn.style.display = "none";
}

function handleAnswer(selectedIndex: number): void {
  const question = engine.getCurrentQuestion();
  if (!question) return;

  const isCorrect = engine.selectAnswer(selectedIndex);

  const buttons = choicesEl.querySelectorAll<HTMLButtonElement>(".choice-btn");
  buttons.forEach((btn, index) => {
    btn.disabled = true;
    if (index === question.answerIndex) {
      btn.classList.add("correct");
    } else if (index === selectedIndex && !isCorrect) {
      btn.classList.add("wrong");
    }
  });

  const state = engine.getState();
  const isLastQuestion =
    state.currentIndex + 1 >= state.questions.length;
  nextBtn.textContent = isLastQuestion ? "결과 보기" : "다음 문제";
  nextBtn.style.display = "inline-block";
}

function renderResult(result: QuizResult): void {
  quizContainer.style.display = "none";
  resultContainer.style.display = "block";

  scoreTextEl.textContent =
    `${result.total}문제 중 ${result.score}문제 정답 (${result.percentage}%)`;

  const gradeMessages: Record<QuizResult["grade"], string> = {
    excellent: "훌륭합니다! TypeScript 마스터에 가까워지고 있습니다.",
    good: "잘 했습니다! 조금 더 연습하면 완벽해질 거예요.",
    average: "절반은 맞췄습니다. 틀린 문제를 복습해보세요.",
    poor: "다시 교재를 읽고 도전해보세요. 화이팅!"
  };
  gradeTextEl.textContent = gradeMessages[result.grade];
}

// 다음 문제 버튼
nextBtn.addEventListener("click", () => {
  engine.nextQuestion();

  const state = engine.getState();
  if (state.phase.kind === "finished") {
    const result = engine.getResult();
    if (result) renderResult(result);
  } else {
    renderQuestion();
  }
});

// 다시 시작 버튼
restartBtn.addEventListener("click", () => {
  engine.reset();
  quizContainer.style.display = "block";
  resultContainer.style.display = "none";
  renderQuestion();
});

// 앱 시작
renderQuestion();
