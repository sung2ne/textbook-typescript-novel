const input = document.getElementById("username");
// input의 타입은 HTMLElement | null 입니다
// HTMLInputElement의 .value 속성은 쓸 수 없습니다

const inputElement = document.getElementById("username") as HTMLInputElement;
// inputElement의 타입은 HTMLInputElement 입니다
console.log(inputElement.value);   // 이제 .value를 쓸 수 있습니다
