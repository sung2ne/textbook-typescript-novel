const button = document.getElementById("btn");
// button의 타입은 HTMLElement | null

// non-null 단언으로 null이 아님을 보장
button!.addEventListener("click", () => {
  console.log("클릭됨");
});

// 단계적으로 쓸 수도 있습니다
const btn = document.getElementById("btn")!;  // HTMLElement (null 제외)
btn.addEventListener("click", () => {});
