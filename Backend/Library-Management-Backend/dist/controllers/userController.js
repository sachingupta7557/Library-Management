"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUser = exports.updateUserStatus = exports.updateUser = exports.getUserWithBooks = exports.userdetail = exports.getUsers = void 0;
const models_1 = require("../models");
const listQuery_1 = require("../utils/listQuery");
const errorHandler_1 = require("../utils/errorHandler");
const getUsers = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const query = (0, listQuery_1.buildListQuery)({
            req,
            searchableFields: [
                "name",
                "email",
                "id",
                "mobile",
                "gender",
                "birthdate",
                "status",
                "role",
            ],
            allowedSortFields: [
                "name",
                "email",
                "created_at",
                "id",
                "mobile",
                "gender",
                "birthdate",
                "status",
                "role",
            ],
        });
        const { count, rows } = yield models_1.User.findAndCountAll({
            where: query.whereCondition,
            limit: query.limitNumber,
            offset: query.offset,
            order: [[query.sortField, query.normalizedOrder]],
        });
        return res.status(200).json({
            success: true,
            message: "Users fetched successfully",
            total: count,
            page: query.pageNumber,
            totalPages: Math.ceil(count / query.limitNumber),
            data: rows,
        });
        // } catch (error: unknown) {
        //   console.error("Get users error:", error);
        //   return res.status(500).json({
        //     success: false,
        //     message: "Internal server error",
        //   });
        // }
    }
    catch (err) {
        (0, errorHandler_1.handleError)(err, res, "An internal system error occurred while fetching user data.");
    }
});
exports.getUsers = getUsers;
const userdetail = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const userDetail = yield models_1.User.findByPk(id);
        return res.status(200).json({
            success: true,
            message: "user fetched successfully",
            data: userDetail,
        });
        // } catch (error: unknown) {
        //   console.error("Get user details error:", error);
        //   return res.status(500).json({
        //     success: false,
        //     message: "Internal server error",
        //   });
        // }
    }
    catch (err) {
        (0, errorHandler_1.handleError)(err, res, "An internal system error occurred while fetching user data.");
    }
});
exports.userdetail = userdetail;
const getUserWithBooks = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = String(req.params.id);
        const user = yield models_1.User.findByPk(id, {
            attributes: { exclude: ["password"] },
            include: [
                {
                    model: models_1.Issue,
                    as: "issues",
                    include: [{ model: models_1.Book, as: "book" }],
                },
            ],
        });
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }
        res.json({
            success: true,
            message: "User fetched successfully",
            data: user,
        });
        // } catch (error: unknown) {
        //   console.error("Get user with books error:", error);
        //   return res.status(500).json({
        //     success: false,
        //     message: "Internal server error",
        //   });
        // }
    }
    catch (err) {
        (0, errorHandler_1.handleError)(err, res, "Unable to fetch user data due to a temporary backend issue. Please retry.");
    }
});
exports.getUserWithBooks = getUserWithBooks;
const updateUser = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = String(req.params.id);
        const user = yield models_1.User.findByPk(id);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }
        yield user.update(req.body);
        res.json({
            success: true,
            message: "User updated successfully",
            data: user,
        });
        // } catch (error: unknown) {
        //   console.error("Update user error:", error);
        //   return res.status(500).json({
        //     success: false,
        //     message: "Internal server error",
        //   });
        // }
    }
    catch (err) {
        (0, errorHandler_1.handleError)(err, res, "Unable to update user data due to a temporary backend issue. Please retry.");
    }
});
exports.updateUser = updateUser;
const updateUserStatus = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = String(req.params.id);
        const user = yield models_1.User.findByPk(id);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }
        user.status = req.body.status;
        yield user.save();
        res.json({
            success: true,
            message: "Status updated successfully",
        });
        // } catch (error: unknown) {
        //   console.error("Update user status error:", error);
        //   return res.status(500).json({
        //     success: false,
        //     message: "Internal server error",
        //   });
        // }
    }
    catch (err) {
        (0, errorHandler_1.handleError)(err, res, "Unable to update user data status due to a temporary backend issue. Please retry.");
    }
});
exports.updateUserStatus = updateUserStatus;
const deleteUser = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = String(req.params.id);
        const user = yield models_1.User.findByPk(id);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }
        yield user.destroy();
        res.json({
            success: true,
            message: "User deleted successfully",
        });
        // } catch (error: unknown) {
        //   console.error("Delete user error:", error);
        //   return res.status(500).json({
        //     success: false,
        //     message: "Internal server error",
        //   });
        // }
    }
    catch (err) {
        (0, errorHandler_1.handleError)(err, res, "Unable to delete user data due to a temporary backend issue. Please retry.");
    }
});
exports.deleteUser = deleteUser;
