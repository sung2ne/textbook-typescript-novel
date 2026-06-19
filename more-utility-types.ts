
// Readonly — 모든 속성을 읽기 전용으로
interface Config {
  host: string;
  port: number;
}

const config: Readonly<Config> = { host: "localhost", port: 3000 };
// config.host = "example.com"; // 오류 — 읽기 전용입니다

// ReturnType — 함수의 반환 타입 추출
function getUserInfo() {
  return { name: "Alice", age: 30, active: true };
}

type UserInfo = ReturnType<typeof getUserInfo>;
// UserInfo의 타입은 { name: string; age: number; active: boolean }

const info: UserInfo = { name: "Bob", age: 25, active: false };

// Parameters — 함수의 매개변수 타입 추출
function createUser(name: string, age: number, role: string): void {
  console.log(name, age, role);
}

type CreateUserParams = Parameters<typeof createUser>;
// CreateUserParams의 타입은 [name: string, age: number, role: string]

const params: CreateUserParams = ["Alice", 30, "admin"];
createUser(...params);
