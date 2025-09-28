"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookswapController = void 0;
const common_1 = require("@nestjs/common");
const bookswap_service_1 = require("./bookswap.service");
const bookswap_dto_1 = require("./bookswap.dto");
const auth_service_1 = require("../auth/auth.service");
const platform_express_1 = require("@nestjs/platform-express");
const multer_1 = require("multer");
const path_1 = require("path");
let BookswapController = class BookswapController {
    constructor(bookswapService, authService) {
        this.bookswapService = bookswapService;
        this.authService = authService;
    }
    async postBook(bookDto, file, req, res) {
        try {
            const userId = await this.bookswapService.extractUserIdFromToken(req, res);
            if (!userId)
                return;
            if (file) {
                const baseUrl = `${req.protocol}://${req.get('host')}`;
                bookDto.image = `${baseUrl}/uploads/${file.filename}`;
            }
            const result = await this.bookswapService.postBook(bookDto, userId);
            return res.status(201).json(result);
        }
        catch (error) {
            return res.status(500).json({
                message: "Internal Server Error",
                error: error.message
            });
        }
    }
    async getAllBooks(res) {
        try {
            const result = await this.bookswapService.getAllBooks();
            return res.status(200).json(result);
        }
        catch (error) {
            return res.status(500).json({
                message: "Internal Server Error",
                error: error.message
            });
        }
    }
    async getMyBooks(req, res) {
        try {
            const userId = await this.bookswapService.extractUserIdFromToken(req, res);
            if (!userId)
                return;
            const result = await this.bookswapService.getMyBooks(userId);
            return res.status(200).json(result);
        }
        catch (error) {
            return res.status(500).json({
                message: "Internal Server Error",
                error: error.message
            });
        }
    }
    async getMyRequests(req, res) {
        try {
            const userId = await this.bookswapService.extractUserIdFromToken(req, res);
            if (!userId)
                return;
            const result = await this.bookswapService.getMyRequests(userId);
            return res.status(200).json(result);
        }
        catch (error) {
            return res.status(500).json({
                message: "Internal Server Error",
                error: error.message
            });
        }
    }
    async getReceivedRequests(req, res) {
        try {
            const userId = await this.bookswapService.extractUserIdFromToken(req, res);
            if (!userId)
                return;
            const result = await this.bookswapService.getReceivedRequests(userId);
            return res.status(200).json(result);
        }
        catch (error) {
            return res.status(500).json({
                message: "Internal Server Error",
                error: error.message
            });
        }
    }
    async getBookById(id, res) {
        try {
            const result = await this.bookswapService.getBookById(id);
            return res.status(200).json(result);
        }
        catch (error) {
            return res.status(404).json({
                message: error.message
            });
        }
    }
    async updateBook(id, updateData, req, res) {
        try {
            const userId = await this.bookswapService.extractUserIdFromToken(req, res);
            if (!userId)
                return;
            const result = await this.bookswapService.updateBook(id, userId, updateData);
            return res.status(200).json(result);
        }
        catch (error) {
            return res.status(400).json({
                message: error.message
            });
        }
    }
    async deleteBook(id, req, res) {
        try {
            const userId = await this.bookswapService.extractUserIdFromToken(req, res);
            if (!userId)
                return;
            const result = await this.bookswapService.deleteBook(id, userId);
            return res.status(200).json(result);
        }
        catch (error) {
            return res.status(400).json({
                message: error.message
            });
        }
    }
    async requestBook(bookId, req, res) {
        try {
            const userId = await this.bookswapService.extractUserIdFromToken(req, res);
            if (!userId)
                return;
            const result = await this.bookswapService.requestBook(bookId, userId);
            return res.status(201).json(result);
        }
        catch (error) {
            return res.status(400).json({
                message: error.message
            });
        }
    }
    async handleBookRequest(requestId, action, req, res) {
        try {
            const userId = await this.bookswapService.extractUserIdFromToken(req, res);
            if (!userId)
                return;
            const result = await this.bookswapService.handleBookRequest(requestId, action, userId);
            return res.status(200).json(result);
        }
        catch (error) {
            return res.status(400).json({
                message: error.message
            });
        }
    }
    async cancelBookRequest(requestId, req, res) {
        try {
            const userId = await this.bookswapService.extractUserIdFromToken(req, res);
            if (!userId)
                return;
            const result = await this.bookswapService.cancelBookRequest(requestId, userId);
            return res.status(200).json(result);
        }
        catch (error) {
            return res.status(400).json({
                message: error.message
            });
        }
    }
    async getBookRequests(bookId, req, res) {
        try {
            const userId = await this.bookswapService.extractUserIdFromToken(req, res);
            if (!userId)
                return;
            const result = await this.bookswapService.getBookRequests(bookId, userId);
            return res.status(200).json(result);
        }
        catch (error) {
            return res.status(400).json({
                message: error.message
            });
        }
    }
};
exports.BookswapController = BookswapController;
__decorate([
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('image', {
        storage: (0, multer_1.diskStorage)({
            destination: './uploads',
            filename: (req, file, cb) => {
                cb(null, Date.now() + (0, path_1.extname)(file.originalname));
            },
        }),
    })),
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.UploadedFile)()),
    __param(2, (0, common_1.Req)()),
    __param(3, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [bookswap_dto_1.PostBookDto, Object, Object, Object]),
    __metadata("design:returntype", Promise)
], BookswapController.prototype, "postBook", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], BookswapController.prototype, "getAllBooks", null);
__decorate([
    (0, common_1.Get)('my-books'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], BookswapController.prototype, "getMyBooks", null);
__decorate([
    (0, common_1.Get)('my-requests'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], BookswapController.prototype, "getMyRequests", null);
__decorate([
    (0, common_1.Get)('requests-received'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], BookswapController.prototype, "getReceivedRequests", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], BookswapController.prototype, "getBookById", null);
__decorate([
    (0, common_1.Put)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Req)()),
    __param(3, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, bookswap_dto_1.PostBookDto, Object, Object]),
    __metadata("design:returntype", Promise)
], BookswapController.prototype, "updateBook", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Req)()),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", Promise)
], BookswapController.prototype, "deleteBook", null);
__decorate([
    (0, common_1.Post)(':id/request'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Req)()),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", Promise)
], BookswapController.prototype, "requestBook", null);
__decorate([
    (0, common_1.Put)('requests/:requestId/:action'),
    __param(0, (0, common_1.Param)('requestId')),
    __param(1, (0, common_1.Param)('action')),
    __param(2, (0, common_1.Req)()),
    __param(3, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object, Object]),
    __metadata("design:returntype", Promise)
], BookswapController.prototype, "handleBookRequest", null);
__decorate([
    (0, common_1.Delete)('requests/:requestId'),
    __param(0, (0, common_1.Param)('requestId')),
    __param(1, (0, common_1.Req)()),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", Promise)
], BookswapController.prototype, "cancelBookRequest", null);
__decorate([
    (0, common_1.Get)(':id/requests'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Req)()),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", Promise)
], BookswapController.prototype, "getBookRequests", null);
exports.BookswapController = BookswapController = __decorate([
    (0, common_1.Controller)('books'),
    __metadata("design:paramtypes", [bookswap_service_1.BookswapService,
        auth_service_1.AuthService])
], BookswapController);
//# sourceMappingURL=bookswap.controller.js.map