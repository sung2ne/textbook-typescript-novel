function getFirst(arr: any[]): any {
  return arr[0];
}

const first = getFirst([1, 2, 3]);

// 컴파일 오류가 없습니다. 하지만 런타임 오류가 납니다.
console.log(first.toUpperCase());   // TypeError: first.toUpperCase is not a function
