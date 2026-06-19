function formatValue(value: string | number): string {
  return value.toUpperCase();  // 오류: 'number' 형식에는 'toUpperCase' 속성이 없습니다.
}
