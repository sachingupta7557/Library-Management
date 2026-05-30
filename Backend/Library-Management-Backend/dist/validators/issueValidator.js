"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.returnBookValidator = exports.issueBookValidator = void 0;
const express_validator_1 = require("express-validator");
exports.issueBookValidator = [
    // body("userId")
    //   .notEmpty()
    //   .withMessage("User ID is required")
    //   .isUUID()
    //   .withMessage("User ID must be a valid UUID"),
    (0, express_validator_1.body)("bookId")
        .notEmpty()
        .withMessage("Book ID is required")
        .isUUID()
        .withMessage("Book ID must be a valid UUID"),
];
exports.returnBookValidator = [
    (0, express_validator_1.body)("status")
        .optional()
        .isIn(["issued", "returned"])
        .withMessage("Status must be 'issued' or 'returned'")
];
