
// any 방식 — 타입 정보가 사라집니다
function getFirstAny(arr: any[]): any {
  return arr[0];
}

const resultAny = getFirstAny([1, 2, 3]);
// resultAny의 타입은 any
// TypeScript가 아무것도 검사하지 않습니다
resultAny.toUpperCase(); // 오류 없음 — 하지만 런타임에 터집니다

// 제네릭 방식 — 타입 정보가 살아있습니다
function getFirst<T>(arr: T[]): T {
  return arr[0];
}

const resultGeneric = getFirst([1, 2, 3]);
// resultGeneric의 타입은 number
// TypeScript가 완전히 검사합니다
resultGeneric.toUpperCase(); // 컴파일 오류 — 미리 잡아냅니다
