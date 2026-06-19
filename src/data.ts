import type { Question, QuizState } from "./types";

export const questions: Question[] = [
  {
    id: 1,
    text: "TypeScript에서 변수의 타입을 명시적으로 선언할 때 쓰는 문법은?",
    choices: [
      "let name = string;",
      "let name: string;",
      "string name;",
      "var name as string;"
    ],
    answerIndex: 1
  },
  {
    id: 2,
    text: "다음 중 TypeScript에만 있고 JavaScript에는 없는 것은?",
    choices: [
      "화살표 함수",
      "Promise",
      "인터페이스(interface)",
      "배열 구조 분해"
    ],
    answerIndex: 2
  },
  {
    id: 3,
    text: "제네릭 함수 `function identity<T>(arg: T): T`에서 T가 의미하는 것은?",
    choices: [
      "항상 string 타입",
      "호출 시 결정되는 타입 매개변수",
      "타입 에러를 무시하는 키워드",
      "TypeScript 버전 번호"
    ],
    answerIndex: 1
  },
  {
    id: 4,
    text: "`string | null` 타입의 변수를 string으로 안전하게 쓰려면?",
    choices: [
      "타입 단언 `as string`만 쓰면 된다",
      "그냥 쓰면 된다, TypeScript가 알아서 처리한다",
      "null 체크 후 사용하거나 옵셔널 체이닝을 쓴다",
      "any로 캐스팅하면 된다"
    ],
    answerIndex: 2
  },
  {
    id: 5,
    text: "TypeScript의 `strict` 모드를 켜면 추가되는 검사가 아닌 것은?",
    choices: [
      "strictNullChecks",
      "noImplicitAny",
      "strictFunctionTypes",
      "noUnusedLocals"
    ],
    answerIndex: 3
  }
];

export function createInitialState(): QuizState {
  return {
    questions,
    currentIndex: 0,
    selectedAnswers: new Array(questions.length).fill(null),
    phase: { kind: "playing" }
  };
}

// 개발 시 데이터 무결성 검사
export function validateQuestions(qs: Question[]): boolean {
  return qs.every((q) => {
    const hasCorrectChoiceCount = q.choices.length === 4;
    const hasValidAnswerIndex =
      q.answerIndex >= 0 && q.answerIndex < q.choices.length;
    return hasCorrectChoiceCount && hasValidAnswerIndex;
  });
}

// 앱 시작 시 한 번 검사 (개발 환경에서만)
if (typeof process !== "undefined" && process.env?.NODE_ENV !== "production") {
  if (!validateQuestions(questions)) {
    console.error("퀴즈 데이터에 오류가 있습니다.");
  }
}
