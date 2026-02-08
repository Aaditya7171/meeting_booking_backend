import { User } from "../module/user.model.js";

export class UserService {
    static async createUser(data: { name: string; email: string }) {
        return User.create(data);
    }

    static async getUserById(id: number) {
        const user = await User.findByPk(id);
        if (!user) {
            throw new Error("User not found");
        }
        return user;
    }
}
