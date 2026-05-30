"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.adminOnly = void 0;
const adminOnly = (req, res, next) => {
    var _a;
    if (((_a = req.user) === null || _a === void 0 ? void 0 : _a.role) !== "admin") {
        return res.status(403).json({
            success: false,
            message: "Sorry! You Cannot Permit To Do This Kind Of Practice You Have Don't Access Contact Admin Panel",
        });
    }
    next();
};
exports.adminOnly = adminOnly;
