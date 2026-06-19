// 문제: 유니온 타입으로는 입력-출력 관계를 표현하기 어렵습니다
function format(value: string | number): string | number {
  if (typeof value === "string") {
    return value.toUpperCase();   // string을 넣으면 string이 나와야 합니다
  }
  return value.toFixed(2);       // number를 넣으면 string이 나옵니다
}

const result = format("hello");   // 타입이 string | number — 불편합니다
// result.toUpperCase()를 호출하려면 타입 단언이 필요합니다
