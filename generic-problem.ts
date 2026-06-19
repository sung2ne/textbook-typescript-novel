function getFirst(arr: any[]): any {
  return arr[0];
}

const firstNumber = getFirst([1, 2, 3]);
const firstString = getFirst(["a", "b", "c"]);

console.log(firstNumber + 10);      // 11 — 작동합니다
console.log(firstString.toUpperCase());  // "A" — 작동합니다
