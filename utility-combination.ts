interface User {
  id: number;
  name: string;
  email: string;
  age: number;
  role: "admin" | "user" | "guest";
}

// 업데이트할 때 — id와 role은 바꿀 수 없고, 나머지는 일부만 변경 가능
type UserUpdateInput = Partial<Omit<User, "id" | "role">>;
// 결과:
// {
//   name?: string;
//   email?: string;
//   age?: number;
// }

function updateUser(id: number, updates: UserUpdateInput): void {
  console.log(`User ${id} 업데이트:`, updates);
}

updateUser(1, { name: "Alice Updated" });
updateUser(2, { age: 31 });
updateUser(3, { email: "new@example.com", age: 25 });
// updateUser(4, { role: "admin" }); // 오류 — role은 바꿀 수 없습니다
