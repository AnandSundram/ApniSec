import { UserRepository } from "../repositories/UserRepository";

const repository = new UserRepository();

export class UserService {
  async getUserProfile(userId: string) {
    const user = await repository.findById(userId);
    if (!user) {
      throw new Error("User not found");
    }
    return {
      id: user.id,
      email: user.email,
      name: user.name,
    };
  }
}






