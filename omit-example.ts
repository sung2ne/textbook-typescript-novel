interface User {
  id: number;
  name: string;
  email: string;
  age: number;
  role: "admin" | "user" | "guest";
}

// Omit<User, "id" | "role">의 타입:
// {
//   name: string;
//   email: string;
//   age: number;
// }

type CreateUserInput = Omit<User, "id" | "role">;
// 새 사용자를 만들 때는 id(서버 생성)와 role(기본값 사용)을 받지 않습니다

function createUser(input: CreateUserInput): User {
  return {
    ...input,
    id: Math.floor(Math.random() * 1000),
    role: "user",  // 기본 역할
  };
}

const newUser = createUser({
  name: "Dave",
  email: "dave@example.com",
  age: 28,
});

console.log(newUser);
// { name: "Dave", email: "dave@example.com", age: 28, id: ..., role: "user" }
