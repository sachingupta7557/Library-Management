"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const dotenv_1 = __importDefault(require("dotenv"));
const authRoutes_1 = __importDefault(require("./routes/authRoutes"));
const userRoutes_1 = __importDefault(require("./routes/userRoutes"));
const bookRoutes_1 = __importDefault(require("./routes/bookRoutes"));
const issueRoutes_1 = __importDefault(require("./routes/issueRoutes"));
const body_parser_1 = __importDefault(require("body-parser"));
const notFoundMiddleware_1 = require("./middlewares/notFoundMiddleware");
dotenv_1.default.config();
const app = (0, express_1.default)();
app.use((0, cookie_parser_1.default)());
app.use((0, cors_1.default)({
    // origin: "http://localhost:3000",
    origin: process.env.FRONTEND_URL,
    credentials: true,
}));
// app.use(cors());
// app.use(express.json());
app.use(body_parser_1.default.json());
app.use(body_parser_1.default.urlencoded({ extended: true }));
app.use("/auth", authRoutes_1.default);
app.use("/users", userRoutes_1.default);
app.use("/books", bookRoutes_1.default);
app.use("/issues", issueRoutes_1.default);
app.use(notFoundMiddleware_1.notFoundHandler);
exports.default = app;
