
// 객체 T에서 키 K에 해당하는 값을 반환합니다
// K extends keyof T — K는 T의 키 중 하나여야 합니다
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const user = {
  name: "Alice",
  age: 30,
  email: "alice@example.com",
};

const name = getProperty(user, "name");
// T = { name: string; age: number; email: string }
// K = "name"
// 반환 타입 T[K] = string

const age = getProperty(user, "age");
// K = "age"
// 반환 타입 T[K] = number

console.log(name.toUpperCase()); // ALICE
console.log(age.toFixed(0));     // 30

// 없는 키는 오류가 납니다
// getProperty(user, "phone"); // 오류: '"phone"'은(는) 'user'의 키가 아닙니다.
