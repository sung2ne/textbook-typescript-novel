
// T는 string 또는 number 중 하나여야 합니다
function displayValue<T extends string | number>(value: T): string {
  return `값: ${value}`;
}

console.log(displayValue(42));       // 값: 42
console.log(displayValue("hello"));  // 값: hello
// displayValue(true);   // 오류 — boolean은 string | number가 아닙니다
// displayValue([]);     // 오류 — 배열도 아닙니다
