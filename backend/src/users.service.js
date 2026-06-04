import { getAllUsers } from "./users.repository";

class UserService {
  async getUsers() {
    const users =
      await getAllUsers();

    return users;
  }
}

export default new UserService();