
// noImplicitAny: false
function greet(name) {  // name의 타입이 any — 경고 없음
  console.log(`안녕, ${name}!`);
}

// noImplicitAny: true
function greet(name) {  // 오류: 매개변수 'name'은 암시적으로 'any' 형식입니다
  console.log(`안녕, ${name}!`);
}

// 해결: 타입을 명시합니다
function greet(name: string) {  // 정상
  console.log(`안녕, ${name}!`);
}
