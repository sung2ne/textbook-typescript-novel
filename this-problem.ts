const counter = {
  count: 0,
  increment() {
    this.count += 1;   // 여기서 this는 counter 객체
    console.log(this.count);
  }
};

counter.increment();   // 1
counter.increment();   // 2

// 문제 발생
const fn = counter.increment;
fn();   // TypeError! this가 counter가 아닙니다
