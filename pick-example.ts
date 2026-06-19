interface User {
  id: number;
  name: string;
  email: string;
  age: number;
  role: "admin" | "user" | "guest";
}

// Pick<User, "id" | "name">의 타입:
// {
//   id: number;
//   name: string;
// }

type UserSummary = Pick<User, "id" | "name">;

function displayUser(user: UserSummary): string {
  return `[${user.id}] ${user.name}`;
}

const summary: UserSummary = { id: 1, name: "Alice" };
console.log(displayUser(summary)); // [1] Alice

// 목록 표시 — id와 name만 필요합니다
const users: UserSummary[] = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
  { id: 3, name: "Carol" },
];

users.forEach((u) => console.log(displayUser(u)));
// [1] Alice
// [2] Bob
// [3] Carol
