function processInput(input: string | null): string {
  // 여기서 input의 타입은 string | null입니다
  console.log(input);  // input: string | null

  if (input === null) {
    return "값이 없습니다.";
  }

  // 이 줄에 도달하면 input은 null이 아닙니다
  // TypeScript는 이것을 압니다: input의 타입은 string입니다
  return input.toUpperCase();  // 안전합니다
}

console.log(processInput("hello"));   // HELLO
console.log(processInput(null));      // 값이 없습니다.
