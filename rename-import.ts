import { add as mathAdd, PI as mathPI } from "./math";

// 다른 파일에서 add라는 이름을 이미 쓰고 있을 때
function add(a: string, b: string): string {
  return a + b;
}

console.log(add("hello", " world")); // "hello world"
console.log(mathAdd(3, 4));          // 7
console.log(mathPI);                 // 3.14159
