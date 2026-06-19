
// 함수 선언식
function identityFn<T>(value: T): T {
  return value;
}

// 함수 표현식
const identityExpr = function <T>(value: T): T {
  return value;
};

// 화살표 함수 (tsx 파일이 아닌 경우)
const identityArrow = <T>(value: T): T => {
  return value;
};

// 모두 동일하게 동작합니다
console.log(identityFn(42));      // 42
console.log(identityExpr(42));    // 42
console.log(identityArrow(42));   // 42
