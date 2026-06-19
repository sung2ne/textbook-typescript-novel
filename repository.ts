
interface HasId {
  id: number;
}

class Repository<T extends HasId> {
  private store: Map<number, T> = new Map();

  save(item: T): T {
    this.store.set(item.id, item);
    return item;
  }

  findById(id: number): T | undefined {
    return this.store.get(id);
  }

  findAll(): T[] {
    return Array.from(this.store.values());
  }

  delete(id: number): boolean {
    return this.store.delete(id);
  }

  count(): number {
    return this.store.size;
  }
}

interface User {
  id: number;
  name: string;
  email: string;
}

interface Product {
  id: number;
  name: string;
  price: number;
}

// 사용자 저장소
const userRepo = new Repository<User>();
userRepo.save({ id: 1, name: "Alice", email: "alice@example.com" });
userRepo.save({ id: 2, name: "Bob", email: "bob@example.com" });

const user = userRepo.findById(1);
console.log(user?.name);  // Alice

const allUsers = userRepo.findAll();
console.log(allUsers.length); // 2

// 상품 저장소
const productRepo = new Repository<Product>();
productRepo.save({ id: 1, name: "노트북", price: 1500000 });
productRepo.save({ id: 2, name: "마우스", price: 30000 });

const product = productRepo.findById(2);
console.log(product?.price.toFixed(0)); // 30000

console.log(productRepo.count()); // 2
