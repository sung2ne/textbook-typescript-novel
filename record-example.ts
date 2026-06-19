
// 각 역할에 대한 권한 목록
type Role = "admin" | "user" | "guest";
type Permission = "read" | "write" | "delete";

const permissions: Record<Role, Permission[]> = {
  admin: ["read", "write", "delete"],
  user: ["read", "write"],
  guest: ["read"],
};

function hasPermission(role: Role, permission: Permission): boolean {
  return permissions[role].includes(permission);
}

console.log(hasPermission("admin", "delete")); // true
console.log(hasPermission("guest", "write"));  // false
console.log(hasPermission("user", "read"));    // true

// 캐시 저장소 — 키는 string, 값은 어떤 타입이든
type Cache = Record<string, unknown>;

const cache: Cache = {};
cache["user:1"] = { id: 1, name: "Alice" };
cache["config"] = { debug: true };
