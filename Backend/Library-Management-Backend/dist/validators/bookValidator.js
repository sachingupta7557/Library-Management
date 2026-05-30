"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.bookValidator = void 0;
const express_validator_1 = require("express-validator");
exports.bookValidator = [
    (0, express_validator_1.body)("title")
        // .matches(/^[^0-9]+$/)
        // .withMessage("Name cannot contain numbers")
        .notEmpty()
        .withMessage("Title value cannot be empty"),
    (0, express_validator_1.body)("author")
        // .matches(/^[^0-9]+$/)
        // .withMessage("Name cannot contain numbers")
        .notEmpty()
        .withMessage("author cannot be empty"),
    (0, express_validator_1.body)("image").custom((value, { req }) => {
        if (!req.file) {
            throw new Error("Image field is required");
        }
        return true;
    }),
    (0, express_validator_1.body)("description").notEmpty(),
    (0, express_validator_1.body)("quantity")
        .notEmpty()
        .isInt({ min: 1 })
        .withMessage("Quantity Cannot be Zero or Less than Zero"),
    (0, express_validator_1.body)("status").optional().isIn(["available", "unavailable"]),
];
