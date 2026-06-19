// setTimeout의 콜백은 () => void
const timeoutId: ReturnType<typeof setTimeout> = setTimeout(() => {
  console.log("1초 후 실행");
}, 1000);

// setInterval의 콜백도 () => void
const intervalId: ReturnType<typeof setInterval> = setInterval(() => {
  console.log("1초마다 실행");
}, 1000);

// 5초 후 정지
setTimeout(() => {
  clearInterval(intervalId);
  console.log("인터벌 정지");
}, 5000);
