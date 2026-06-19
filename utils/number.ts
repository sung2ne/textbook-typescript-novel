export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function formatCurrency(amount: number): string {
  return amount.toLocaleString("ko-KR") + "원";
}
