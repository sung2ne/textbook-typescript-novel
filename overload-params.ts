// 날짜 만들기: 하나씩 또는 객체로
function createDate(timestamp: number): Date;
function createDate(year: number, month: number, day: number): Date;
function createDate(yearOrTimestamp: number, month?: number, day?: number): Date {
  if (month !== undefined && day !== undefined) {
    return new Date(yearOrTimestamp, month - 1, day);
  }
  return new Date(yearOrTimestamp);
}

const date1 = createDate(1706745600000);      // 타임스탬프로 생성
const date2 = createDate(2024, 2, 1);         // 년, 월, 일로 생성

console.log(date1.toLocaleDateString("ko-KR"));   // 2024. 2. 1.
console.log(date2.toLocaleDateString("ko-KR"));   // 2024. 2. 1.

// 오버로드에 없는 방식으로 호출하면 오류
const date3 = createDate(2024, 2);   // 오류: 이 오버로드와 일치하지 않습니다
