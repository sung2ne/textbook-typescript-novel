const square = function(n: number): number {
  return n * n;
};

const greet = function(name: string): string {
  return `안녕하세요, ${name}님!`;
};

console.log(square(5));      // 25
console.log(greet("박지수")); // 안녕하세요, 박지수님!
