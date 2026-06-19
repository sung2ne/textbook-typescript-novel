function getFirst<T>(arr: T[]): T {
  return arr[0];
}

const firstNumber = getFirst([1, 2, 3]);
// TypeScript가 추론: T는 number
// firstNumber의 타입은 number

const firstString = getFirst(["a", "b", "c"]);
// TypeScript가 추론: T는 string
// firstString의 타입은 string

console.log(firstNumber + 10);          // 11
console.log(firstString.toUpperCase()); // "A"

// 이제 잘못 쓰면 컴파일 오류가 납니다
console.log(firstNumber.toUpperCase()); // 오류: 'number' 형식에는 'toUpperCase' 속성이 없습니다.
