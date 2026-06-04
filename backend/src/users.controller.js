import userService from "./users.service";

class UserController {
  async getUsers(req, res, next) {
    try {
      const users =
        await userService.getUsers();

      res.status(200).json(users);
    } catch (error) {
      next(error);
    }
  }
}

export default new UserController();