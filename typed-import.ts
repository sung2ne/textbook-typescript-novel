import type { User } from "./user";
import type { Point } from "./math";

// 이 파일은 User와 Point를 타입으로만 씁니다.
// 런타임에는 이 import가 완전히 사라집니다.

function greet(user: User): string {
  return `안녕하세요, ${user.name}님`;
}

function distance(a: Point, b: Point): number {
  return Math.sqrt((b.x - a.x) ** 2 + (b.y - a.y) ** 2);
}
