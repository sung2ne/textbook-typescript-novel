function describe(value: string | number | boolean): string {
  if (typeof value === "string") {
    return `문자열: "${value}" (길이: ${value.length})`;
  } else if (typeof value === "number") {
    return `숫자: ${value.toFixed(2)}`;
  } else {
    return `불리언: ${value ? "참" : "거짓"}`;
  }
}

console.log(describe("TypeScript"));  // 문자열: "TypeScript" (길이: 10)
console.log(describe(3.14159));       // 숫자: 3.14
console.log(describe(true));          // 불리언: 참
