function getFirst<T>(arr: T[]): T | undefined {
  return arr[0];
}

// 추론 — TypeScript가 number[]를 보고 T = number
const a = getFirst([1, 2, 3]);

// 명시 — T를 직접 string으로 지정
const b = getFirst<string>(["a", "b", "c"]);

// 빈 배열은 추론이 안 됩니다 — never[]로 추론됩니다
const c = getFirst([]);        // c의 타입은 never | undefined
const d = getFirst<number>([]); // d의 타입은 number | undefined
