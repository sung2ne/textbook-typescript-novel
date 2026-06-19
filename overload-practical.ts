interface InputElement {
  type: "input";
  value: string;
  focus(): void;
}

interface ButtonElement {
  type: "button";
  label: string;
  click(): void;
}

interface SelectElement {
  type: "select";
  options: string[];
  selectedIndex: number;
}

// 각 ID에 따라 반환 타입이 다릅니다
function getElement(id: "username-input"): InputElement;
function getElement(id: "submit-btn"): ButtonElement;
function getElement(id: "country-select"): SelectElement;
function getElement(id: string): InputElement | ButtonElement | SelectElement {
  // 실제 구현 (예시)
  if (id === "username-input") {
    return { type: "input", value: "", focus() {} };
  }
  if (id === "submit-btn") {
    return { type: "button", label: "제출", click() {} };
  }
  return { type: "select", options: [], selectedIndex: 0 };
}

const input = getElement("username-input");
input.focus();    // InputElement의 메서드 — 타입 단언 없이 바로 사용 가능

const button = getElement("submit-btn");
button.click();   // ButtonElement의 메서드

const select = getElement("country-select");
console.log(select.options);   // SelectElement의 속성
