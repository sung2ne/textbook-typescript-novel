function wrap<T>(value: T): { data: T } {
  return { data: value };
}

const result1 = wrap(100);
// T = number 로 추론
// result1의 타입은 { data: number }
console.log(result1.data.toFixed(2));   // 100.00

const result2 = wrap("TypeScript");
// T = string 으로 추론
// result2의 타입은 { data: string }
console.log(result2.data.toUpperCase()); // TYPESCRIPT

const result3 = wrap({ name: "Alice", age: 30 });
// T = { name: string; age: number } 로 추론
// result3의 타입은 { data: { name: string; age: number } }
console.log(result3.data.name); // Alice
