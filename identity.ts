function identity<T>(value: T): T {
  return value;
}

const num = identity(42);
// T는 number로 추론됩니다
// num의 타입은 number

const str = identity("hello");
// T는 string으로 추론됩니다
// str의 타입은 string

const arr = identity([1, 2, 3]);
// T는 number[]로 추론됩니다
// arr의 타입은 number[]

console.log(num.toFixed(2));    // 42.00
console.log(str.toUpperCase()); // HELLO
console.log(arr.length);        // 3
