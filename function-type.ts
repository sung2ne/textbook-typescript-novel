// 함수 타입에 이름 붙이기
type NumberCallback = (value: number) => void;
type StringTransformer = (text: string) => string;
type Validator = (input: unknown) => boolean;

function applyToAll(items: number[], callback: NumberCallback): void {
  items.forEach(item => callback(item));
}

function transformText(text: string, transformer: StringTransformer): string {
  return transformer(text);
}

// 사용
applyToAll([1, 2, 3], (n) => console.log(n * n));  // 1, 4, 9

const upper = transformText("hello typescript", (s) => s.toUpperCase());
console.log(upper);   // HELLO TYPESCRIPT

const shout = transformText("안녕하세요", (s) => s + "!!!");
console.log(shout);   // 안녕하세요!!!
