interface Circle {
  kind: "circle";   // 리터럴 타입 — 이 필드가 판별자입니다
  radius: number;
}

interface Rectangle {
  kind: "rectangle";
  width: number;
  height: number;
}

interface Triangle {
  kind: "triangle";
  base: number;
  height: number;
}

type Shape = Circle | Rectangle | Triangle;

function getArea(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      // shape는 Circle입니다
      return Math.PI * shape.radius ** 2;
    case "rectangle":
      // shape는 Rectangle입니다
      return shape.width * shape.height;
    case "triangle":
      // shape는 Triangle입니다
      return (shape.base * shape.height) / 2;
  }
}

const shapes: Shape[] = [
  { kind: "circle", radius: 5 },
  { kind: "rectangle", width: 4, height: 6 },
  { kind: "triangle", base: 3, height: 8 },
];

shapes.forEach(shape => {
  console.log(`${shape.kind}: ${getArea(shape).toFixed(2)}`);
});
// circle: 78.54
// rectangle: 24.00
// triangle: 12.00
