function showLength(value: string | number): void {
  let length: number;

  if (typeof value === "string") {
    length = value.length;   // value는 string — 안전합니다
  } else {
    length = value.toString().length;   // value는 number
  }

  // 블록을 벗어나면 value는 다시 string | number입니다
  console.log(`값: ${value}, 길이: ${length}`);
}

showLength("hello");  // 값: hello, 길이: 5
showLength(12345);    // 값: 12345, 길이: 5
