
interface Page<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  hasNext: boolean;
}

interface User {
  id: number;
  name: string;
  email: string;
}

interface Post {
  id: number;
  title: string;
  content: string;
}

function createPage<T>(items: T[], total: number, page: number, pageSize: number): Page<T> {
  return {
    items,
    total,
    page,
    pageSize,
    hasNext: page * pageSize < total,
  };
}

const userPage = createPage<User>(
  [
    { id: 1, name: "Alice", email: "alice@example.com" },
    { id: 2, name: "Bob", email: "bob@example.com" },
  ],
  50,
  1,
  10
);

console.log(userPage.total);          // 50
console.log(userPage.hasNext);        // true
console.log(userPage.items[0].name);  // Alice

const postPage = createPage<Post>(
  [{ id: 1, title: "첫 글", content: "내용" }],
  1,
  1,
  10
);

console.log(postPage.items[0].title); // 첫 글
console.log(postPage.hasNext);        // false
