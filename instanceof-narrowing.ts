class Circle {
  constructor(public radius: number) {}

  area(): number {
    return Math.PI * this.radius ** 2;
  }
}

class Rectangle {
  constructor(public width: number, public height: number) {}

  area(): number {
    return this.width * this.height;
  }
}

function describeShape(shape: Circle | Rectangle): string {
  if (shape instanceof Circle) {
    // 이 블록 안에서 shape는 Circle입니다
    return `원: 반지름 ${shape.radius}, 넓이 ${shape.area().toFixed(2)}`;
  } else {
    // 이 블록 안에서 shape는 Rectangle입니다
    return `직사각형: ${shape.width} × ${shape.height}, 넓이 ${shape.area()}`;
  }
}

const c = new Circle(5);
const r = new Rectangle(4, 6);

console.log(describeShape(c));  // 원: 반지름 5, 넓이 78.54
console.log(describeShape(r));  // 직사각형: 4 × 6, 넓이 24
