"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Issue = void 0;
const sequelize_1 = require("sequelize");
const database_1 = require("../config/database");
class Issue extends sequelize_1.Model {
}
exports.Issue = Issue;
Issue.init({
    id: {
        type: sequelize_1.DataTypes.UUID,
        primaryKey: true,
        defaultValue: sequelize_1.DataTypes.UUIDV4,
        allowNull: false,
    },
    bookId: {
        type: sequelize_1.DataTypes.UUID,
        allowNull: false,
        references: { model: "books", key: "id" },
    },
    userId: {
        type: sequelize_1.DataTypes.UUID,
        allowNull: false,
        references: { model: "users", key: "id" },
    },
    issueDate: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: false,
        defaultValue: sequelize_1.DataTypes.NOW,
    },
    returnDate: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: true,
    },
    status: {
        type: sequelize_1.DataTypes.ENUM("issued", "returned"),
        allowNull: false,
        defaultValue: "issued",
    },
}, {
    sequelize: database_1.sequelize,
    tableName: "issues",
    timestamps: true,
    paranoid: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
    deletedAt: "deleted_at",
});
