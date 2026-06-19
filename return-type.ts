
// 추론에 맡기기
function pickRandom<T>(arr: T[]) {
  const index = Math.floor(Math.random() * arr.length);
  return arr[index];  // TypeScript가 T를 반환한다고 추론
}

// 명시하기 — 의도가 더 명확합니다
function pickRandom2<T>(arr: T[]): T {
  const index = Math.floor(Math.random() * arr.length);
  return arr[index];
}

const randomNum = pickRandom([1, 2, 3, 4, 5]);
// randomNum의 타입은 number

const randomStr = pickRandom(["apple", "banana", "cherry"]);
// randomStr의 타입은 string

console.log(randomNum.toFixed(0));    // 1~5 중 하나
console.log(randomStr.toUpperCase()); // APPLE, BANANA, CHERRY 중 하나
