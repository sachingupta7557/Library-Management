"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notFoundHandler = void 0;
const notFoundHandler = (req, res, next) => {
    res.status(404).json({
        success: false,
        // status: 404,
        message: "Sorry For In-Convienient The Page You Try To Find Not Available In Our Domain",
    });
};
exports.notFoundHandler = notFoundHandler;
