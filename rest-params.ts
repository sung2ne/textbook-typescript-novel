function sum(...numbers: number[]): number {
  return numbers.reduce((total, n) => total + n, 0);
}

console.log(sum(1, 2, 3));           // 6
console.log(sum(10, 20, 30, 40));    // 100
console.log(sum());                  // 0

function logAll(prefix: string, ...messages: string[]): void {
  messages.forEach(msg => {
    console.log(`[${prefix}] ${msg}`);
  });
}

logAll("INFO", "서버 시작", "포트 3000", "준비 완료");
// [INFO] 서버 시작
// [INFO] 포트 3000
// [INFO] 준비 완료
