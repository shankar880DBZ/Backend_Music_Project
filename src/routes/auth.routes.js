const express = require("express");
const router = express.Router();
const authController = require("../controllers/auth.controller.js");

const validationRules = require("../middlewares/validation.middleware.js");

router.post("/register", validationRules.registerUserValidationRules, authController.registerUser );
router.post("/login", authController.loginUser );
router.post("/logout", authController.logoutUser );

module.exports = router;