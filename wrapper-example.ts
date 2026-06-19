
// any 방식
function wrapInArrayAny(value: any): any[] {
  return [value];
}

const wrappedAny = wrapInArrayAny(42);
// wrappedAny의 타입은 any[] — 원소가 뭔지 모릅니다
const first = wrappedAny[0];
// first의 타입은 any

// 제네릭 방식
function wrapInArray<T>(value: T): T[] {
  return [value];
}

const wrappedNumber = wrapInArray(42);
// wrappedNumber의 타입은 number[] — 원소가 number임을 압니다
const firstNumber = wrappedNumber[0];
// firstNumber의 타입은 number

const wrappedString = wrapInArray("hello");
// wrappedString의 타입은 string[]
const firstString = wrappedString[0];
// firstString의 타입은 string

console.log(firstNumber.toFixed(2));    // 42.00
console.log(firstString.toUpperCase()); // HELLO
