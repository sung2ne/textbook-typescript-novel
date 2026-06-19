
// T는 어떤 객체여도 됩니다
// K는 T의 키 중 하나여야 합니다
function pluck<T, K extends keyof T>(arr: T[], key: K): T[K][] {
  return arr.map((item) => item[key]);
}

interface Person {
  name: string;
  age: number;
  city: string;
}

const people: Person[] = [
  { name: "Alice", age: 30, city: "서울" },
  { name: "Bob", age: 25, city: "부산" },
  { name: "Carol", age: 35, city: "대전" },
];

const names = pluck(people, "name");
// 반환 타입은 string[]
console.log(names); // ["Alice", "Bob", "Carol"]

const ages = pluck(people, "age");
// 반환 타입은 number[]
console.log(ages);  // [30, 25, 35]

const cities = pluck(people, "city");
// 반환 타입은 string[]
console.log(cities); // ["서울", "부산", "대전"]

// 없는 키는 컴파일 오류
// pluck(people, "email"); // 오류
