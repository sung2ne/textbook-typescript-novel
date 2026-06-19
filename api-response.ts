
interface ApiResponse<T> {
  data: T;
  status: number;
  message: string;
  success: boolean;
}

// 사용자 API 응답
interface User {
  id: number;
  name: string;
  email: string;
}

// 상품 API 응답
interface Product {
  id: number;
  name: string;
  price: number;
}

// 사용자 목록 응답
const userListResponse: ApiResponse<User[]> = {
  data: [
    { id: 1, name: "Alice", email: "alice@example.com" },
    { id: 2, name: "Bob", email: "bob@example.com" },
  ],
  status: 200,
  message: "성공",
  success: true,
};

// 단일 상품 응답
const productResponse: ApiResponse<Product> = {
  data: { id: 10, name: "노트북", price: 1500000 },
  status: 200,
  message: "성공",
  success: true,
};

// TypeScript가 data의 타입을 정확하게 압니다
console.log(userListResponse.data[0].name.toUpperCase()); // ALICE
console.log(productResponse.data.price.toFixed(0));       // 1500000
