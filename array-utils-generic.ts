
function groupBy<T, K extends string | number>(
  arr: T[],
  getKey: (item: T) => K
): Record<K, T[]> {
  return arr.reduce(
    (result, item) => {
      const key = getKey(item);
      if (!result[key]) {
        result[key] = [];
      }
      result[key].push(item);
      return result;
    },
    {} as Record<K, T[]>
  );
}

function sortBy<T>(arr: T[], getKey: (item: T) => number | string): T[] {
  return [...arr].sort((a, b) => {
    const keyA = getKey(a);
    const keyB = getKey(b);
    return keyA < keyB ? -1 : keyA > keyB ? 1 : 0;
  });
}

function unique<T>(arr: T[], getKey: (item: T) => unknown): T[] {
  const seen = new Set();
  return arr.filter((item) => {
    const key = getKey(item);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

// 사용 예시
interface Order {
  id: number;
  userId: number;
  product: string;
  amount: number;
}

const orders: Order[] = [
  { id: 1, userId: 1, product: "노트북", amount: 1500000 },
  { id: 2, userId: 2, product: "마우스", amount: 30000 },
  { id: 3, userId: 1, product: "키보드", amount: 80000 },
  { id: 4, userId: 3, product: "모니터", amount: 400000 },
  { id: 5, userId: 2, product: "헤드셋", amount: 120000 },
];

// 사용자별로 주문 묶기
const ordersByUser = groupBy(orders, (o) => o.userId);
console.log(ordersByUser[1].length); // 2 — userId 1의 주문 수

// 금액 기준으로 정렬
const sortedOrders = sortBy(orders, (o) => o.amount);
console.log(sortedOrders[0].product);  // 마우스 (가장 저렴)
console.log(sortedOrders[4].product);  // 노트북 (가장 비쌈)

// userId 기준으로 중복 제거 (각 사용자의 첫 번째 주문만)
const firstOrders = unique(orders, (o) => o.userId);
console.log(firstOrders.length); // 3 — 사용자 3명
