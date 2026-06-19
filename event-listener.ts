const button = document.getElementById("submit-btn");

// addEventListener의 두 번째 인수는 EventListener 타입
// event 매개변수는 MouseEvent로 추론됩니다
button?.addEventListener("click", (event: MouseEvent) => {
  console.log(`클릭 위치: (${event.clientX}, ${event.clientY})`);
  event.preventDefault();
});

// input 이벤트
const input = document.getElementById("search-input") as HTMLInputElement;
input?.addEventListener("input", (event: Event) => {
  const target = event.target as HTMLInputElement;
  console.log(`입력값: ${target.value}`);
});

// keydown 이벤트
document.addEventListener("keydown", (event: KeyboardEvent) => {
  if (event.key === "Enter") {
    console.log("Enter 키가 눌렸습니다.");
  }
});
