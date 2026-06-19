import { chunk, unique, capitalize, clamp, formatCurrency } from "./utils";

const numbers = [1, 2, 3, 4, 5, 6, 7, 8];
console.log(chunk(numbers, 3));       // [[1, 2, 3], [4, 5, 6], [7, 8]]
console.log(unique([1, 1, 2, 3, 3])); // [1, 2, 3]

console.log(capitalize("hello"));     // Hello
console.log(truncate("긴 문장", 5));  // ...은 없지만 동작 확인

console.log(clamp(15, 0, 10));        // 10
console.log(formatCurrency(50000));   // 50,000원
