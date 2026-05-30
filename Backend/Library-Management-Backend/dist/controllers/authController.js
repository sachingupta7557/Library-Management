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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = exports.register = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const models_1 = require("../models");
const jwt_1 = require("../utils/jwt");
const errorHandler_1 = require("../utils/errorHandler");
const register = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { name, email, password, mobile, gender, birthdate } = req.body;
        const existing = yield models_1.User.findOne({ where: { email } });
        if (existing) {
            return res.status(400).json({
                success: false,
                message: "Email already exists",
            });
        }
        const hashed = yield bcryptjs_1.default.hash(password, 10);
        const user = yield models_1.User.create({
            name,
            email,
            password: hashed,
            mobile,
            gender,
            birthdate,
        });
        const token = (0, jwt_1.generateToken)({ id: user.id, role: user.role });
        res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: [user],
        });
        // } catch (error: unknown) {
        //   console.error("Register Error:", error);
        //   return res.status(500).json({
        //     success: false,
        //     message: "Internal server error",
        //   });
        // }
    }
    catch (err) {
        (0, errorHandler_1.handleError)(err, res, "Registration failed due to a technical issue. Please try again in a few minutes");
    }
});
exports.register = register;
const login = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { email, password } = req.body;
        const user = yield models_1.User.findOne({ where: { email } });
        if (!user) {
            return res.status(400).json({
                success: false,
                message: "Invalid Credentials",
            });
        }
        const match = yield bcryptjs_1.default.compare(password, user.password);
        if (!match) {
            return res.status(400).json({
                success: false,
                message: "Invalid Credentials",
            });
        }
        const token = (0, jwt_1.generateToken)({ id: user.id, role: user.role });
        res.cookie("token", token, {
            httpOnly: true,
            secure: true,
            sameSite: "none",
        });
        res.json({
            success: true,
            message: "Login Successfully",
            data: [user],
            token,
        });
        // } catch (error: unknown) {
        //   console.error("Login Error:", error);
        //   return res.status(500).json({
        //     success: false,
        //     message: "Internal server error",
        //   });
        // }
    }
    catch (err) {
        (0, errorHandler_1.handleError)(err, res, "An unexpected error occurred. Please try again later.");
    }
});
exports.login = login;
