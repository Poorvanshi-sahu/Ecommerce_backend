const User = require("../../database/mongo/models/user.model");

class AuthRepository {
    async create(data) {
        return User.create(data);
    }

    async findById(id) {
        return User.findById(id);
    }

    async findByEmail(email) {
        return User.findOne({ email });
    }

    async findAll() {
        return User.find();
    }

    async totalDocument() {
        return User.countDocuments({});
    }
}

module.exports = new AuthRepository();