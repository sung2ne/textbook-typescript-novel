function printAll(...items: (string | number | boolean)[]): void {
  items.forEach(item => {
    console.log(String(item));
  });
}

printAll("TypeScript", 42, true, "재미있다", 100);
// TypeScript
// 42
// true
// 재미있다
// 100
