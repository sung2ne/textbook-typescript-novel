// 타입 단언 없이는 .value에 접근할 수 없습니다
const emailInput = document.getElementById("email") as HTMLInputElement;
const submitButton = document.querySelector(".submit-btn") as HTMLButtonElement;
const canvas = document.getElementById("myCanvas") as HTMLCanvasElement;
const ctx = canvas.getContext("2d");   // 이제 canvas가 HTMLCanvasElement임을 압니다

// 버튼 클릭 이벤트
submitButton.addEventListener("click", () => {
  const email = emailInput.value;
  console.log(`제출된 이메일: ${email}`);
});
