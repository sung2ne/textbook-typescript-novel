import type { User, ApiResponse } from "../types";
import { groupBy } from "../utils";

let users: User[] = [];
let nextId = 1;

export function createUser(name: string, email: string): ApiResponse<User> {
  const user: User = {
    id: nextId++,
    name,
    email,
    role: "member",
  };
  users.push(user);
  return { data: user, message: "사용자가 생성되었습니다.", success: true };
}

export function findUser(id: number): ApiResponse<User | null> {
  const user = users.find((u) => u.id === id) ?? null;
  if (!user) {
    return { data: null, message: "사용자를 찾을 수 없습니다.", success: false };
  }
  return { data: user, message: "사용자를 찾았습니다.", success: true };
}

export function getUsersByRole(): Record<string, User[]> {
  return groupBy(users, "role");
}

export function getAllUsers(): User[] {
  return [...users];
}
