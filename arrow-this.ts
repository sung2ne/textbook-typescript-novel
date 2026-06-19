class Timer {
  private seconds = 0;

  // 일반 함수 메서드 — this가 바뀔 수 있습니다
  startRegular() {
    setInterval(function() {
      this.seconds += 1;   // TypeError: this가 Timer가 아닙니다
      console.log(this.seconds);
    }, 1000);
  }

  // 화살표 함수 메서드 — this가 항상 Timer 인스턴스입니다
  startArrow() {
    setInterval(() => {
      this.seconds += 1;   // 정상: this는 Timer 인스턴스
      console.log(this.seconds);
    }, 1000);
  }
}

const timer = new Timer();
timer.startArrow();   // 1, 2, 3, ... (정상 동작)
