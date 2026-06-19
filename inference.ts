function multiply(a: number, b: number) {
  return a * b;   // TypeScript가 반환 타입을 number로 추론합니다
}

function getFullName(first: string, last: string) {
  return `${first} ${last}`;   // string으로 추론합니다
}

const result = multiply(3, 4);     // result의 타입은 number
const name = getFullName("이", "민준");  // name의 타입은 string
