"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authValidator = exports.registerValidator = void 0;
const express_validator_1 = require("express-validator");
const mobile = /^\+?[1-9]\d{1,14}$/;
exports.registerValidator = [
    (0, express_validator_1.body)("name")
        .isString()
        .withMessage("Name Bust Be String Only...")
        .notEmpty()
        .withMessage("Name Field Cannot Be Empty"),
    (0, express_validator_1.body)("email")
        .isEmail()
        .notEmpty()
        .withMessage("E-mail Field Cannot Be Empty"),
    (0, express_validator_1.body)("password")
        .isLength({ min: 6 })
        .withMessage("Minimum length of password must be 6 digit or above"),
    // body("mobile")
    // .optional()
    //   .matches(mobile)
    //   .withMessage("Invalid mobile number format"),
    (0, express_validator_1.body)("mobile")
        .optional({ nullable: true, checkFalsy: true })
        .matches(/^\+?[1-9]\d{1,14}$/)
        .withMessage("Invalid mobile number format"),
    (0, express_validator_1.body)("gender").isIn(["male", "female", "other"]),
    (0, express_validator_1.body)("birthdate").isDate(),
];
exports.authValidator = [
    (0, express_validator_1.body)("email").isEmail().notEmpty().withMessage("E-mail Is Compulsory"),
    (0, express_validator_1.body)("password").notEmpty().withMessage("Password Is Compulsory"),
];
