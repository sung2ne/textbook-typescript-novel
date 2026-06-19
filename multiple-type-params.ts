function pair<T, U>(first: T, second: U): [T, U] {
  return [first, second];
}

const p1 = pair(1, "hello");
// T = number, U = string
// p1의 타입은 [number, string]
console.log(p1[0].toFixed(1));    // 1.0
console.log(p1[1].toUpperCase()); // HELLO

const p2 = pair("Alice", 30);
// T = string, U = number
// p2의 타입은 [string, number]
console.log(p2[0].toUpperCase()); // ALICE
console.log(p2[1].toFixed(0));    // 30

const p3 = pair(true, [1, 2, 3]);
// T = boolean, U = number[]
// p3의 타입은 [boolean, number[]]
