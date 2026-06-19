interface User {
  id: number;
  name: string;
  email: string;
  age: number;
  role: "admin" | "user" | "guest";
}

// Partial<User>의 타입:
// {
//   id?: number;
//   name?: string;
//   email?: string;
//   age?: number;
//   role?: "admin" | "user" | "guest";
// }

function updateUser(userId: number, updates: Partial<User>): void {
  // updates에는 User의 어떤 속성이든 일부만 들어올 수 있습니다
  console.log(`User ${userId} 업데이트:`, updates);
}

updateUser(1, { name: "Alice Updated" });
// name만 업데이트

updateUser(2, { age: 31, email: "new@example.com" });
// age와 email만 업데이트

updateUser(3, {});
// 아무것도 업데이트하지 않는 것도 됩니다
