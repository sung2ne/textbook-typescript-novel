interface User {
  name: string;
  email: string;
  age: number;
}

// 서버에서 받은 데이터가 실제로는 불완전할 수 있습니다
const serverData = { name: "이민준" };   // email, age가 없습니다
const user = serverData as User;          // 컴파일 오류 없음

// 런타임에서 오류가 납니다
console.log(user.email.toUpperCase());   // TypeError: Cannot read properties of undefined
console.log(user.age + 1);              // NaN
