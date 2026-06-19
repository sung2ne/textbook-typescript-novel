
class Stack<T> {
  private items: T[] = [];

  push(item: T): void {
    this.items.push(item);
  }

  pop(): T | undefined {
    return this.items.pop();
  }

  peek(): T | undefined {
    return this.items[this.items.length - 1];
  }

  isEmpty(): boolean {
    return this.items.length === 0;
  }

  get size(): number {
    return this.items.length;
  }
}

// 숫자 스택
const numberStack = new Stack<number>();
numberStack.push(1);
numberStack.push(2);
numberStack.push(3);

console.log(numberStack.peek());  // 3
console.log(numberStack.pop());   // 3
console.log(numberStack.size);    // 2

// 문자열 스택
const stringStack = new Stack<string>();
stringStack.push("a");
stringStack.push("b");
stringStack.push("c");

console.log(stringStack.pop());   // c
console.log(stringStack.peek());  // b

// 타입이 섞이면 오류가 납니다
// numberStack.push("hello"); // 오류 — string은 number가 아닙니다
