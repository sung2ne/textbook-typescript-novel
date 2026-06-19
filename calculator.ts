function add(a: number, b: number): number {
  return a + b;
}

function describe(name: string, age: number, isStudent: boolean): string {
  const status = isStudent ? "학생" : "직장인";
  return `${name}(${age}세)은 ${status}입니다.`;
}

console.log(add(10, 20));                            // 30
console.log(describe("박지수", 21, true));           // 박지수(21세)은 학생입니다.
console.log(describe("이민준", 28, false));          // 이민준(28세)은 직장인입니다.
