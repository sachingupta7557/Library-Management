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
exports.deleteBook = exports.updateBook = exports.getBookById = exports.getBooks = exports.createBook = void 0;
const models_1 = require("../models");
const listQuery_1 = require("../utils/listQuery");
const errorHandler_1 = require("../utils/errorHandler");
const cloudinary_1 = __importDefault(require("../config/cloudinary"));
const createBook = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { title, author, description, quantity, status } = req.body;
        const result = yield cloudinary_1.default.uploader.upload(req.file.path);
        const book = yield models_1.Book.create({
            title,
            author,
            // image: req.file!.filename,
            image: result.secure_url,
            description,
            quantity,
            status,
        });
        res.status(201).json({
            success: true,
            message: "Book created successfully",
            data: book,
        });
        // } catch (error: unknown) {
        //   console.error("Create book error:", error);
        //   return res.status(500).json({
        //     success: false,
        //     message: "Internal server error",
        //   });
        // }
    }
    catch (err) {
        (0, errorHandler_1.handleError)(err, res, "Something went wrong on our end. The book could not be created. Please try again in a few minutes.");
    }
});
exports.createBook = createBook;
const getBooks = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const query = (0, listQuery_1.buildListQuery)({
            req,
            searchableFields: [
                "title",
                "author",
                "created_at",
                "id",
                "image",
                "description",
                "quantity",
                "status",
                "updated_at",
            ],
            allowedSortFields: [
                "title",
                "author",
                "created_at",
                "id",
                "image",
                "description",
                "quantity",
                "status",
                "updated_at",
            ],
        });
        const { count, rows } = yield models_1.Book.findAndCountAll({
            where: query.whereCondition,
            limit: query.limitNumber,
            offset: query.offset,
            order: [[query.sortField, query.normalizedOrder]],
        });
        return res.status(200).json({
            success: true,
            message: rows.length ? "Books fetched successfully" : "No books found",
            total: count,
            page: query.pageNumber,
            totalPages: Math.ceil(count / query.limitNumber),
            data: rows,
        });
    }
    catch (err) {
        (0, errorHandler_1.handleError)(err, res, "We are currently experiencing technical difficulties. Please try again shortly");
    }
});
exports.getBooks = getBooks;
const getBookById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = String(req.params.id);
        const book = yield models_1.Book.findByPk(id);
        if (!book) {
            return res.status(404).json({
                success: false,
                message: "Book not found",
            });
        }
        res.json({
            success: true,
            message: "Book fetched successfully",
            data: book,
        });
        // } catch (error: unknown) {
        //   console.error("Get book error:", error);
        //   return res.status(500).json({
        //     success: false,
        //     message: "Internal server error",
        //   });
        // }
    }
    catch (err) {
        (0, errorHandler_1.handleError)(err, res, "We are currently experiencing technical difficulties. Please try again shortly");
    }
});
exports.getBookById = getBookById;
const updateBook = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = String(req.params.id);
        const book = yield models_1.Book.findByPk(id);
        if (!book) {
            return res.status(404).json({
                success: false,
                message: "Book not found",
            });
        }
        if (req.file) {
            const result = yield cloudinary_1.default.uploader.upload(req.file.path);
            req.body.image = result.secure_url;
        }
        const issuedCount = yield models_1.Issue.count({
            where: {
                bookId: id,
                status: "issued",
            },
        });
        if (req.body.quantity !== undefined && req.body.quantity < issuedCount) {
            return res.status(400).json({
                success: false,
                message: "Quantity cannot be less than issued books",
            });
        }
        yield book.update(req.body);
        res.json({
            success: true,
            message: "Book updated successfully",
            data: book,
        });
        // } catch (error: unknown) {
        //   console.error("Update book error:", error);
        //   return res.status(500).json({
        //     success: false,
        //     message: "Internal server error",
        //   });
        // }
    }
    catch (err) {
        (0, errorHandler_1.handleError)(err, res, "The update could not be completed due to a temporary server issue.");
    }
});
exports.updateBook = updateBook;
const deleteBook = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = String(req.params.id);
        const book = yield models_1.Book.findByPk(id);
        if (!book) {
            return res.status(404).json({
                success: false,
                message: "Book not found",
            });
        }
        const issuedBook = yield models_1.Issue.findOne({
            where: {
                bookId: id,
                status: "issued",
            },
        });
        if (issuedBook) {
            return res.status(400).json({
                success: false,
                message: "Cannot delete book. It is currently issued",
            });
        }
        yield book.destroy();
        res.json({
            success: true,
            message: "Book deleted successfully",
        });
        // } catch (error: unknown) {
        //   console.error("Delete book error:", error);
        //   return res.status(500).json({
        //     success: false,
        //     message: "Internal server error",
        //   });
        // }
    }
    catch (err) {
        (0, errorHandler_1.handleError)(err, res, "Try again in a few moments. The issue might be temporary");
    }
});
exports.deleteBook = deleteBook;
