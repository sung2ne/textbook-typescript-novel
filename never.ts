function throwError(message: string): never {
  throw new Error(message);
  // 이 줄 이후 코드는 절대 실행되지 않습니다
}

function infiniteLoop(): never {
  while (true) {
    // 영원히 실행
  }
}

// 실용적인 활용: 도달할 수 없는 경우 처리
function assertUnreachable(value: never): never {
  throw new Error(`처리되지 않은 값: ${value}`);
}
