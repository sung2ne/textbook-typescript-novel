interface User {
  name: string;
  nickname?: string;   // 선택적 속성 — string | undefined
}

function greetUser(user: User): string {
  if (user.nickname !== undefined) {
    // 이 블록 안에서 user.nickname은 string입니다
    return `안녕하세요, ${user.nickname}님!`;
  }
  return `안녕하세요, ${user.name}님!`;
}

console.log(greetUser({ name: "이민준", nickname: "민준쌤" }));  // 안녕하세요, 민준쌤님!
console.log(greetUser({ name: "박지수" }));                      // 안녕하세요, 박지수님!
