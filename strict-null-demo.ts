
// strictNullChecks: false (기본값, 권장하지 않음)
// let name: string = null; // 오류 없음 — 위험합니다

// strictNullChecks: true
let userName: string = null; // 오류: 'null'은 'string'에 할당할 수 없습니다

let maybeNull: string | null = null; // 정상 — 명시적으로 허용했습니다
