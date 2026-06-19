function getLength<T>(value: T): number {
  return value.length;  // 오류: 'T' 형식에 'length' 속성이 없습니다.
}
