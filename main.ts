import UserService from "./user";
import { User } from "./user";

const service = new UserService();

const newUser: User = { id: 1, name: "김철수", email: "chulsoo@example.com" };
service.addUser(newUser);

const found = service.findById(1);
console.log(found?.name); // 김철수
