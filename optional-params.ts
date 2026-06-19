function greet(name: string, greeting?: string): string {
  if (greeting) {
    return `${greeting}, ${name}님!`;
  }
  return `안녕하세요, ${name}님!`;
}

console.log(greet("이민준"));               // 안녕하세요, 이민준님!
console.log(greet("박지수", "좋은 아침"));  // 좋은 아침, 박지수님!
