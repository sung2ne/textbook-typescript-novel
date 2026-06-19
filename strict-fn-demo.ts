
type Handler = (event: MouseEvent) => void;

function handleClick(handler: Handler) {
  const event = new MouseEvent("click");
  handler(event);
}

// strictFunctionTypes: false
// const fn: Handler = (e: Event) => {};  // 오류 없음 — 하지만 위험

// strictFunctionTypes: true
const fn: Handler = (e: Event) => {};  // 오류: Event는 MouseEvent보다 넓습니다
const fn2: Handler = (e: MouseEvent) => {};  // 정상
