function formatValue(value: string | number): string {
  if (typeof value === "string") {
    // 이 블록 안에서 value는 string입니다
    return value.toUpperCase();   // 안전하게 사용 가능
  } else {
    // 이 블록 안에서 value는 number입니다
    return value.toFixed(2);      // 안전하게 사용 가능
  }
}

console.log(formatValue("hello"));  // HELLO
console.log(formatValue(3.14159));  // 3.14
