type Mapper<T, U> = (item: T) => U;
type Predicate<T> = (item: T) => boolean;

function myMap<T, U>(items: T[], mapper: Mapper<T, U>): U[] {
  const result: U[] = [];
  for (const item of items) {
    result.push(mapper(item));
  }
  return result;
}

function myFilter<T>(items: T[], predicate: Predicate<T>): T[] {
  const result: T[] = [];
  for (const item of items) {
    if (predicate(item)) {
      result.push(item);
    }
  }
  return result;
}

const numbers = [1, 2, 3, 4, 5];

// number[] → string[]
const texts = myMap(numbers, (n) => `${n}번`);
console.log(texts);   // ["1번", "2번", "3번", "4번", "5번"]

// 짝수만 필터링
const evens = myFilter(numbers, (n) => n % 2 === 0);
console.log(evens);   // [2, 4]
