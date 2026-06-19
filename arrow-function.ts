// 화살표 함수에 직접 타입 붙이기
const add = (a: number, b: number): number => a + b;

const greet = (name: string): string => `안녕하세요, ${name}님!`;

const logMessage = (message: string): void => {
  console.log(`[LOG] ${message}`);
};

console.log(add(3, 7));         // 10
console.log(greet("이민준"));   // 안녕하세요, 이민준님!
logMessage("화살표 함수");     // [LOG] 화살표 함수
