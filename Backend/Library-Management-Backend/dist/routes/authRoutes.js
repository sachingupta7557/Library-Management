"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const authController_1 = require("../controllers/authController");
const validationMiddleware_1 = require("../middlewares/validationMiddleware");
const userValidator_1 = require("../validators/userValidator");
const authMiddleware_1 = require("../middlewares/authMiddleware");
const router = (0, express_1.Router)();
router.post("/register", userValidator_1.registerValidator, validationMiddleware_1.validate, authController_1.register);
router.post("/login", userValidator_1.authValidator, validationMiddleware_1.validate, authController_1.login);
router.get("/me", authMiddleware_1.authenticate, (req, res) => {
    res.json({
        success: true,
        data: req.user,
    });
});
router.post("/logout", (req, res) => {
    res.clearCookie("token");
    res.json({
        success: true,
        message: "Logged out",
    });
});
exports.default = router;
