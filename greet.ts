function greet(name: string): string {
  return `안녕하세요, ${name}님!`;
}

console.log(greet("이민준"));   // 안녕하세요, 이민준님!
console.log(greet(42));         // 오류: 'number' 형식의 인수는 'string' 형식의 매개변수에 할당될 수 없습니다.
