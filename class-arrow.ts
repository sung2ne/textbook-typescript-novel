class ButtonHandler {
  private clickCount = 0;

  // 일반 메서드 — 이벤트 리스너로 쓰면 this가 바뀝니다
  handleClickRegular() {
    this.clickCount += 1;
    console.log(`클릭 횟수: ${this.clickCount}`);
  }

  // 화살표 함수 필드 — this가 항상 인스턴스입니다
  handleClickArrow = () => {
    this.clickCount += 1;
    console.log(`클릭 횟수: ${this.clickCount}`);
  };
}

const handler = new ButtonHandler();

// 일반 메서드는 참조 전달 시 this가 끊깁니다
const regularFn = handler.handleClickRegular;
// regularFn();   // TypeScript가 오류를 낼 수 있습니다

// 화살표 함수 필드는 this가 유지됩니다
const arrowFn = handler.handleClickArrow;
arrowFn();   // 클릭 횟수: 1
arrowFn();   // 클릭 횟수: 2

// 실제 이벤트 리스너 등록
// document.getElementById("btn")?.addEventListener("click", handler.handleClickArrow);
