
// { length: number }를 가진 타입만 받습니다
function getLength<T extends { length: number }>(value: T): number {
  return value.length;
}

console.log(getLength("hello"));        // 5 — string은 length가 있습니다
console.log(getLength([1, 2, 3]));      // 3 — 배열도 length가 있습니다
console.log(getLength({ length: 10 })); // 10 — 명시적으로 length를 가진 객체도 됩니다

// 오류 — number에는 length가 없습니다
// getLength(42);   // 오류: 'number' 형식의 인수는 '{ length: number }' 형식의 매개 변수에 할당할 수 없습니다.
