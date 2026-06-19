
// 제네릭이 필요 없는 경우 — 타입이 고정되어 있습니다
function addNumbers(a: number, b: number): number {
  return a + b;
}

// 제네릭이 필요한 경우 — 타입이 호출 시점에 결정됩니다
function identity<T>(value: T): T {
  return value;
}

// 제네릭처럼 보이지만 필요 없는 경우 — 반환 타입이 매개변수와 무관합니다
// 이 함수는 어떤 값이든 받아서 항상 string을 반환합니다
function stringify(value: unknown): string {
  return String(value);
}

// 타입 매개변수가 한 곳에만 쓰이는 경우 — 의미가 없습니다
// 아래 함수에서 T는 아무 역할도 하지 않습니다 (이렇게 쓰지 마세요)
function print<T>(value: T): void {
  console.log(value);
}
// 이 경우는 그냥 unknown을 쓰는 게 낫습니다
function print2(value: unknown): void {
  console.log(value);
}
