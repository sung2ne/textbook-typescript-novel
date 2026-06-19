function getFirstNumber(arr: number[]): number {
  return arr[0];
}

function getFirstString(arr: string[]): string {
  return arr[0];
}

function getFirstBoolean(arr: boolean[]): boolean {
  return arr[0];
}

console.log(getFirstNumber([1, 2, 3]));       // 1
console.log(getFirstString(["a", "b", "c"])); // "a"
console.log(getFirstBoolean([true, false]));  // true
