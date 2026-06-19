
interface HasName {
  name: string;
}

function greet<T extends HasName>(item: T): string {
  return `안녕하세요, ${item.name}님!`;
}

interface User {
  name: string;
  age: number;
}

interface Product {
  name: string;
  price: number;
}

const user: User = { name: "Alice", age: 30 };
const product: Product = { name: "노트북", price: 1500000 };

console.log(greet(user));    // 안녕하세요, Alice님!
console.log(greet(product)); // 안녕하세요, 노트북님!

// name이 없는 타입은 오류가 납니다
// greet({ age: 30 });   // 오류
// greet(42);            // 오류
