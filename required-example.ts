interface UserDraft {
  name: string;
  email?: string;
  age?: number;
}

// Required<UserDraft>의 타입:
// {
//   name: string;
//   email: string;  // 필수가 됩니다
//   age: number;    // 필수가 됩니다
// }

function submitUserForm(user: Required<UserDraft>): void {
  // 모든 필드가 반드시 채워져 있어야 합니다
  console.log(`폼 제출: ${user.name}, ${user.email}, ${user.age}`);
}

submitUserForm({ name: "Alice", email: "alice@example.com", age: 30 });
// submitUserForm({ name: "Alice" }); // 오류 — email과 age가 필요합니다
