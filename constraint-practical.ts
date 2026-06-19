
// 비교 가능한 타입 — length 속성이 있거나 숫자인 경우
function longest<T extends { length: number }>(a: T, b: T): T {
  return a.length >= b.length ? a : b;
}

const longerArray = longest([1, 2, 3], [4, 5]);
// T = number[]
// 반환 타입은 number[]
console.log(longerArray); // [1, 2, 3]

const longerString = longest("typescript", "js");
// T = string
// 반환 타입은 string
console.log(longerString); // "typescript"

// 숫자는 length가 없어서 오류가 납니다
// longest(10, 20); // 오류
