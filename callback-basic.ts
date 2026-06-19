function processNumber(value: number, callback: (result: number) => void): void {
  const doubled = value * 2;
  callback(doubled);
}

processNumber(5, (result) => {
  console.log(`결과: ${result}`);   // 결과: 10
});

processNumber(10, (result) => {
  console.log(`결과의 제곱: ${result * result}`);   // 결과의 제곱: 400
});
