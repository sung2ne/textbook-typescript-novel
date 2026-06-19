interface UserInfo {
  name: string;
  age: number;
  greet(this: UserInfo): string;   // this의 타입을 명시
}

function greetUser(this: UserInfo): string {
  return `안녕하세요, ${this.name}님! (${this.age}세)`;
}

const user: UserInfo = {
  name: "이민준",
  age: 22,
  greet: greetUser
};

console.log(user.greet());   // 안녕하세요, 이민준님! (22세)

// this가 잘못된 컨텍스트에서 호출되면 오류
const standalone = greetUser;
standalone();   // 오류: void 형식의 'this' 컨텍스트를 'UserInfo' 형식의 메서드 'this'에 할당할 수 없습니다
