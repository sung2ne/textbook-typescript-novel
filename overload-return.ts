interface TextResult {
  type: "text";
  value: string;
}

interface NumberResult {
  type: "number";
  value: number;
}

function parse(input: string): TextResult;
function parse(input: number): NumberResult;
function parse(input: string | number): TextResult | NumberResult {
  if (typeof input === "string") {
    return { type: "text", value: input.trim() };
  }
  return { type: "number", value: Math.floor(input) };
}

const textResult = parse("  TypeScript  ");
console.log(textResult.type);    // text
console.log(textResult.value);   // TypeScript

const numberResult = parse(3.9);
console.log(numberResult.type);    // number
console.log(numberResult.value);   // 3

// TypeScript는 각 경우의 반환 타입을 정확히 알고 있습니다
// textResult.type은 "text"이고 numberResult.type은 "number"입니다
