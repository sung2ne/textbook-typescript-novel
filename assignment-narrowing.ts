let value: string | number;

value = "안녕하세요";
// 여기서 value의 타입은 string입니다
console.log(value.toUpperCase());   // 안전합니다

value = 42;
// 여기서 value의 타입은 number입니다
console.log(value.toFixed(2));      // 안전합니다
