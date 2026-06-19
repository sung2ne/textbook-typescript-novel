
// 배열에서 첫 번째 요소 반환
function first<T>(arr: T[]): T | undefined {
  return arr.length > 0 ? arr[0] : undefined;
}

// 배열에서 마지막 요소 반환
function last<T>(arr: T[]): T | undefined {
  return arr.length > 0 ? arr[arr.length - 1] : undefined;
}

// 배열에서 특정 인덱스 요소 반환
function getAt<T>(arr: T[], index: number): T | undefined {
  return arr[index];
}

// 두 배열 합치기
function concat<T>(arr1: T[], arr2: T[]): T[] {
  return [...arr1, ...arr2];
}

// 사용 예시
const numbers = [10, 20, 30, 40, 50];
console.log(first(numbers));         // 10
console.log(last(numbers));          // 50
console.log(getAt(numbers, 2));      // 30

const names = ["Alice", "Bob", "Carol"];
const moreNames = ["Dave", "Eve"];
const allNames = concat(names, moreNames);
console.log(allNames); // ["Alice", "Bob", "Carol", "Dave", "Eve"]

// 반환 타입이 정확합니다
const firstNum = first(numbers);      // number | undefined
const firstStr = first(names);        // string | undefined
