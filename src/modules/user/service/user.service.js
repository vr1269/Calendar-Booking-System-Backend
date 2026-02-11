const User = require('../model/user.model');
const AppError = require('../../../utils/AppError');

class UserService {
    async createUser(data) {
        // basic check if email exists (sequelize unique constraint also handles this but good to fail fast)
        const existingUser = await User.findOne({ where: { email: data.email } });
        if (existingUser) {
            throw new AppError('Email already in use', 400);
        }
        return await User.create(data);
    }

    async getUserById(id) {
        const user = await User.findByPk(id);
        if (!user) {
            throw new AppError('User not found', 404);
        }
        return user;
    }
}

module.exports = new UserService();
