class TodoList {
  private items: string[] = [];

  add(item: string): void {
    this.items.push(item);
    console.log(`"${item}" 추가됨`);
  }

  remove(item: string): boolean {
    const index = this.items.indexOf(item);
    if (index === -1) return false;
    this.items.splice(index, 1);
    console.log(`"${item}" 제거됨`);
    return true;
  }

  getAll(): string[] {
    return [...this.items];   // 복사본을 반환합니다
  }

  count(): number {
    return this.items.length;
  }
}

const todo = new TodoList();
todo.add("TypeScript 공부");
todo.add("운동하기");
todo.add("독서");

console.log(todo.count());    // 3
console.log(todo.getAll());   // ["TypeScript 공부", "운동하기", "독서"]

todo.remove("운동하기");
console.log(todo.count());    // 2
