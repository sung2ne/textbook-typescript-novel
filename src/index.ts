import { createUser, findUser, getUsersByRole } from "./services/user";

// 사용자 생성
const result1 = createUser("김철수", "chulsoo@example.com");
const result2 = createUser("이영희", "younghee@example.com");
const result3 = createUser("박민준", "minjun@example.com");

console.log(result1.message); // 사용자가 생성되었습니다.
console.log(result2.data.name); // 이영희

// 사용자 조회
const found = findUser(1);
if (found.success && found.data) {
  console.log(`찾은 사용자: ${found.data.name}`);
}

// 역할별 그룹핑
const byRole = getUsersByRole();
console.log("역할별 사용자:", byRole);
