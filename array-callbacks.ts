interface Product {
  name: string;
  price: number;
  inStock: boolean;
}

const products: Product[] = [
  { name: "TypeScript 교재", price: 28000, inStock: true },
  { name: "JavaScript 입문서", price: 22000, inStock: false },
  { name: "알고리즘 문제집", price: 35000, inStock: true },
  { name: "데이터베이스 가이드", price: 30000, inStock: true }
];

// forEach: (value: T) => void
products.forEach((product) => {
  if (product.inStock) {
    console.log(`${product.name}: ${product.price.toLocaleString()}원`);
  }
});

// map: (value: T) => U
const names: string[] = products.map((product) => product.name);
console.log(names);

// filter: (value: T) => boolean
const available: Product[] = products.filter((product) => product.inStock);
console.log(available.length);   // 3

// reduce: (acc: U, value: T) => U
const totalPrice: number = products.reduce((sum, product) => {
  return sum + product.price;
}, 0);
console.log(`총 가격: ${totalPrice.toLocaleString()}원`);   // 총 가격: 115,000원
