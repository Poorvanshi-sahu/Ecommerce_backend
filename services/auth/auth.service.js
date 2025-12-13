const commonConstants = require("../../config/constants/commonConstants");
const statusCode = require("../../config/constants/statusCodes");
const authRepository = require("./auth.repository");

class AuthService {
    async register(reqData) {
        let { email, role } = reqData;

        let user = await authRepository.findByEmail(email);

        if (user) {
            return {
                httpStatus: statusCode.BAD_REQUEST,
                body: {
                    success: false,
                    message: commonConstants.alreadyExists("user"),
                    data: {}
                }
            }
        }

        let isFirstUser = await authRepository.totalDocument() == 0;

        reqData.role = isFirstUser ? "admin" : role;

        user = await authRepository.create(reqData);

        return {
            httpStatus: statusCode.CREATED,
            body: {
                success: true,
                message: commonConstants.created("USER"),
                data: user
            }
        }
    }
}

module.exports = new AuthService();