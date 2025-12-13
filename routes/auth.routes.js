const express = require("express");
const authController = require("../services/auth/auth.controller");
const router = express.Router();

router.post("/register", authController.register);

module.exports = router;