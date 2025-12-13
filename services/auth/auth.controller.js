const authService = require("./auth.service");
const errors = require("../../utils/errors");
const commonConstants = require("../../config/constants/commonConstants");

class AuthController {
    async register(req, res, next) {
        try {
            const { name, email, password, phone, role } = req.body;

            const reqData = { name, email, password, phone, role };

            const response = await authService.register(reqData);

            return res.status(response.httpStatus).json(response.body);
        } catch (error) {
            next(new errors.OperationalError(commonConstants.WENT_WRONG));
        }
    }
}

module.exports = new AuthController();