
// 제네릭 인터페이스
interface ApiResponse<T> {
  data: T;
  status: number;
  success: boolean;
  message: string;
}

// 제네릭 제약
interface HasId {
  id: number;
}

// 제네릭 함수 — 성공 응답 생성
function successResponse<T>(data: T): ApiResponse<T> {
  return {
    data,
    status: 200,
    success: true,
    message: "성공",
  };
}

// 제네릭 함수 — 실패 응답 생성
function errorResponse<T>(message: string): ApiResponse<T | null> {
  return {
    data: null,
    status: 400,
    success: false,
    message,
  };
}

// 유틸리티 타입과 조합
interface User {
  id: number;
  name: string;
  email: string;
  password: string;
}

type PublicUser = Omit<User, "password">;
// 비밀번호를 제외한 공개 정보

// 제네릭 클래스
class UserService {
  private users: User[] = [];

  create(input: Omit<User, "id">): ApiResponse<PublicUser> {
    const newUser: User = { ...input, id: this.users.length + 1 };
    this.users.push(newUser);

    const { password, ...publicUser } = newUser;
    return successResponse(publicUser);
  }

  findById(id: number): ApiResponse<PublicUser | null> {
    const user = this.users.find((u) => u.id === id);
    if (!user) {
      return errorResponse("사용자를 찾을 수 없습니다.");
    }

    const { password, ...publicUser } = user;
    return successResponse(publicUser);
  }
}

const service = new UserService();

const createResult = service.create({
  name: "Alice",
  email: "alice@example.com",
  password: "secret123",
});

console.log(createResult.success);       // true
console.log(createResult.data?.name);    // Alice
// createResult.data?.password           // 오류 — password는 없습니다

const findResult = service.findById(1);
console.log(findResult.data?.email);     // alice@example.com

const notFound = service.findById(99);
console.log(notFound.success);           // false
console.log(notFound.message);           // 사용자를 찾을 수 없습니다.
