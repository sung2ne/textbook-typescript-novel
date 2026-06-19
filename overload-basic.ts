// 오버로드 시그니처 (선언만, 구현 없음)
function format(value: string): string;
function format(value: number): string;

// 구현 시그니처 (실제 코드)
function format(value: string | number): string {
  if (typeof value === "string") {
    return value.toUpperCase();
  }
  return value.toFixed(2);
}

const result1 = format("hello");   // string으로 추론됩니다
const result2 = format(3.14159);   // string으로 추론됩니다

console.log(result1);   // HELLO
console.log(result2);   // 3.14
console.log(result1.toLowerCase());   // hello (타입 단언 없이 바로 사용 가능)
