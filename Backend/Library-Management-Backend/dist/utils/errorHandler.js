"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleError = void 0;
const handleError = (err, res, context) => {
    res.status(500).json({
        success: false,
        msg: `${context !== null && context !== void 0 ? context : "Error"}`,
        error: err.message,
    });
};
exports.handleError = handleError;
