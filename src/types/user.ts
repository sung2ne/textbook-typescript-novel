export type UserRole = "admin" | "member" | "guest";

export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  createdAt: Date;
}

export interface UserProfile extends User {
  bio: string;
  avatarUrl: string;
}

export type CreateUserInput = Omit<User, "id" | "createdAt">;
export type UpdateUserInput = Partial<CreateUserInput>;
