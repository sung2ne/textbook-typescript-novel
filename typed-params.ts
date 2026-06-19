interface User {
  name: string;
  age: number;
  email: string;
}

function printUserInfo(user: User): void {
  console.log(`이름: ${user.name}`);
  console.log(`나이: ${user.age}세`);
  console.log(`이메일: ${user.email}`);
}

function formatId(id: number | string): string {
  if (typeof id === "number") {
    return `ID-${id.toString().padStart(6, "0")}`;
  }
  return `ID-${id.toUpperCase()}`;
}

const user: User = {
  name: "이민준",
  age: 22,
  email: "minjun@example.com"
};

printUserInfo(user);
console.log(formatId(42));       // ID-000042
console.log(formatId("abc"));    // ID-ABC
