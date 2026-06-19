
interface HasId {
  id: number;
}

function clone<T extends HasId>(item: T): T {
  return { ...item };
}

interface User {
  id: number;
  name: string;
  age: number;
}

const original: User = { id: 1, name: "Alice", age: 30 };
const copy = clone(original);
// copy의 타입은 User — HasId가 아닙니다

console.log(copy.id);    // 1
console.log(copy.name);  // Alice — User의 속성도 유지됩니다
console.log(copy.age);   // 30
