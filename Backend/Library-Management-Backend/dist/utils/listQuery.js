"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildListQuery = void 0;
const sequelize_1 = require("sequelize");
const buildListQuery = ({ req, searchableFields, allowedSortFields, }) => {
    const { page = "1", limit = "10", search, sort_by = "created_at", order = "desc", } = req.query;
    const pageNumber = parseInt(page);
    const limitNumber = parseInt(limit);
    if (isNaN(pageNumber) || pageNumber <= 0) {
        throw new Error("Page must be a number greater than 0");
    }
    if (isNaN(limitNumber) || limitNumber <= 0) {
        throw new Error("Limit must be a number greater than 0");
    }
    const offset = (pageNumber - 1) * limitNumber;
    let whereCondition = {};
    if (search) {
        whereCondition = {
            [sequelize_1.Op.or]: searchableFields.map((field) => ({
                [field]: { [sequelize_1.Op.like]: `%${search}%` },
            })),
        };
    }
    const sortField = allowedSortFields.includes(sort_by)
        ? sort_by
        : "created_at";
    const normalizedOrder = order.toLowerCase();
    const allowedOrders = ["asc", "desc"];
    if (!allowedOrders.includes(normalizedOrder)) {
        throw new Error("Invalid sortOrder. Use 'asc' or 'desc'.");
    }
    return {
        pageNumber,
        limitNumber,
        offset,
        whereCondition,
        sortField,
        normalizedOrder,
    };
};
exports.buildListQuery = buildListQuery;
