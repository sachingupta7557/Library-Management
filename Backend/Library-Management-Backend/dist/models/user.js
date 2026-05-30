"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
const sequelize_1 = require("sequelize");
const database_1 = require("../config/database");
class User extends sequelize_1.Model {
}
exports.User = User;
User.init({
    id: {
        type: sequelize_1.DataTypes.UUID,
        primaryKey: true,
        defaultValue: sequelize_1.DataTypes.UUIDV4,
        allowNull: false,
    },
    name: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    email: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
        unique: true,
    },
    // update this
    // mobile: {
    //   type: DataTypes.STRING,
    //   allowNull: true,
    //   unique: true,
    //   validate: {
    //     isNumeric: true,
    //     // len: [10, 10],
    //     is: /^\+?[1-9]\d{1,14}$/,
    //   },
    // },
    mobile: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true,
        unique: true,
        validate: {
            isValidMobile(value) {
                if (!value)
                    return;
                const match = /^\+?[1-9]\d{1,14}$/;
                if (!match.test(value)) {
                    throw new Error("Invalid mobile number format");
                }
            },
        },
    },
    // update this
    password: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
        validate: {
            notEmpty: true,
        },
    },
    // update this
    gender: {
        type: sequelize_1.DataTypes.ENUM("male", "female", "other"),
        allowNull: false,
    },
    // update this
    birthdate: {
        type: sequelize_1.DataTypes.DATEONLY,
        allowNull: false,
        validate: {
            isDate: true,
        },
    },
    // update this
    status: {
        type: sequelize_1.DataTypes.ENUM("active", "inactive"),
        allowNull: false,
        defaultValue: "active",
    },
    // update this
    role: {
        type: sequelize_1.DataTypes.ENUM("student", "admin"),
        allowNull: false,
        defaultValue: "student",
    },
}, {
    sequelize: database_1.sequelize,
    tableName: "users",
    timestamps: true,
    paranoid: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
    deletedAt: "deleted_at",
});
