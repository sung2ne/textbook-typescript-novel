// 인터페이스로 메서드 타입 정의
interface Calculator {
  add(a: number, b: number): number;
  subtract(a: number, b: number): number;
  multiply(a: number, b: number): number;
  // 화살표 함수 스타일로도 정의할 수 있습니다
  divide: (a: number, b: number) => number;
}

const calc: Calculator = {
  add(a, b) { return a + b; },
  subtract(a, b) { return a - b; },
  multiply(a, b) { return a * b; },
  divide: (a, b) => {
    if (b === 0) throw new Error("0으로 나눌 수 없습니다.");
    return a / b;
  }
};

console.log(calc.add(10, 5));       // 15
console.log(calc.subtract(10, 5));  // 5
console.log(calc.multiply(3, 4));   // 12
console.log(calc.divide(20, 4));    // 5
