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
exports.BookswapService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const bookswap_schema_1 = require("./bookswap.schema");
const mongoose_2 = require("mongoose");
const user_schema_1 = require("../user/user.schema");
const auth_service_1 = require("../auth/auth.service");
const bookswap_enum_1 = require("./bookswap.enum");
let BookswapService = class BookswapService {
    constructor(bookswapSchema, userSchema, authService) {
        this.bookswapSchema = bookswapSchema;
        this.userSchema = userSchema;
        this.authService = authService;
    }
    async postBook(bookDto, userId) {
        const book = await this.bookswapSchema.create({
            ...bookDto,
            owner: userId,
        });
        return {
            message: "Book posted successfully",
            data: book
        };
    }
    async getAllBooks() {
        const books = await this.bookswapSchema.find().populate('owner', 'name email avatar');
        return {
            message: "Books retrieved successfully",
            data: books
        };
    }
    async getMyBooks(userId) {
        const books = await this.bookswapSchema.find({ owner: userId });
        return {
            message: "Your books retrieved successfully",
            data: books
        };
    }
    async getBookById(bookId) {
        const book = await this.bookswapSchema.findById(bookId).populate('owner', 'name email avatar');
        if (!book) {
            throw new common_1.NotFoundException('Book not found');
        }
        return {
            message: "Book retrieved successfully",
            data: book
        };
    }
    async updateBook(bookId, userId, updateData) {
        const book = await this.bookswapSchema.findOne({ _id: bookId, owner: userId });
        if (!book)
            throw new common_1.NotFoundException('Book not found or you are not allowed to update');
        const updatedBook = await this.bookswapSchema.findOneAndUpdate({ _id: bookId, owner: userId }, updateData, { new: true });
        return {
            message: "Book updated successfully",
            data: updatedBook
        };
    }
    async deleteBook(bookId, userId) {
        const deletedBook = await this.bookswapSchema.findOneAndDelete({ _id: bookId, owner: userId });
        if (!deletedBook)
            throw new common_1.NotFoundException('Book not found or you are not allowed to delete');
        return {
            message: "Book deleted successfully",
            data: deletedBook
        };
    }
    async extractUserIdFromToken(req, res) {
        try {
            const authorizationToken = req.headers.authorization;
            if (!authorizationToken) {
                res.status(401).json({ message: 'No authorization token provided' });
                return null;
            }
            const { tokenPayload } = this.authService.decodeAuthToken(authorizationToken);
            if (!tokenPayload || !tokenPayload.id) {
                res.status(401).json({ message: 'Invalid token payload' });
                return null;
            }
            const verifiedPayload = this.authService.verifyAuthToken(authorizationToken);
            return verifiedPayload.id;
        }
        catch (error) {
            res.status(401).json({
                message: 'Invalid or expired token',
                error: error.message
            });
            return null;
        }
    }
    async requestBook(bookId, userId) {
        const book = await this.bookswapSchema.findById(bookId);
        if (!book) {
            throw new common_1.NotFoundException('Book not found');
        }
        if (book.owner.toString() === userId) {
            throw new Error('You cannot request your own book');
        }
        const existingRequest = book.requests.find(req => req.user.toString() === userId && req.status === bookswap_enum_1.Status.PENDING);
        if (existingRequest) {
            throw new Error('You already have a pending request for this book');
        }
        book.requests.push({
            user: new mongoose_2.Types.ObjectId(userId),
            status: bookswap_enum_1.Status.PENDING,
            createdAt: new Date()
        });
        book.totalRequests += 1;
        await book.save();
        return {
            message: 'Book request sent successfully',
            data: book
        };
    }
    async handleBookRequest(requestId, action, ownerId) {
        const book = await this.bookswapSchema.findOne({
            'requests._id': requestId,
            owner: ownerId
        }).populate('requests.user', 'name email');
        if (!book) {
            throw new common_1.NotFoundException('Request not found or you are not authorized');
        }
        const request = book.requests.find(req => req._id.toString() === requestId);
        if (!request) {
            throw new common_1.NotFoundException('Request not found');
        }
        if (request.status !== bookswap_enum_1.Status.PENDING) {
            throw new Error('Request has already been processed');
        }
        request.status = action === 'accept' ? bookswap_enum_1.Status.ACCEPTED : bookswap_enum_1.Status.DECLINED;
        await book.save();
        return {
            message: `Request ${action}ed successfully`,
            data: { book, request }
        };
    }
    async getMyRequests(userId) {
        const books = await this.bookswapSchema.find({
            'requests.user': userId
        });
        const myRequests = [];
        books.forEach(book => {
            const userRequest = book.requests.find(req => req.user.toString() === userId);
            if (userRequest) {
                myRequests.push({
                    requestId: userRequest._id,
                    book: {
                        _id: book._id,
                        title: book.title,
                        author: book.author,
                        condition: book.condition,
                        image: book.image,
                        owner: book.owner
                    },
                    status: userRequest.status,
                    createdAt: userRequest.createdAt
                });
            }
        });
        return {
            message: 'Your requests retrieved successfully',
            data: myRequests
        };
    }
    async getReceivedRequests(userId) {
        const books = await this.bookswapSchema.find({
            owner: userId,
            'requests.0': { $exists: true }
        }).populate('requests.user', 'name email avatar');
        const receivedRequests = [];
        books.forEach(book => {
            book.requests.forEach(request => {
                receivedRequests.push({
                    requestId: request._id,
                    book: {
                        _id: book._id,
                        title: book.title,
                        author: book.author,
                        condition: book.condition,
                        image: book.image
                    },
                    requester: request.user,
                    status: request.status,
                    createdAt: request.createdAt
                });
            });
        });
        return {
            message: 'Received requests retrieved successfully',
            data: receivedRequests
        };
    }
    async cancelBookRequest(requestId, userId) {
        const book = await this.bookswapSchema.findOne({
            'requests._id': requestId,
            'requests.user': userId
        });
        if (!book) {
            throw new common_1.NotFoundException('Request not found or you are not authorized to cancel this request');
        }
        const requestIndex = book.requests.findIndex(req => req._id.toString() === requestId && req.user.toString() === userId);
        if (requestIndex === -1) {
            throw new common_1.NotFoundException('Request not found');
        }
        const request = book.requests[requestIndex];
        if (request.status !== bookswap_enum_1.Status.PENDING) {
            throw new Error('Can only cancel pending requests');
        }
        book.requests.splice(requestIndex, 1);
        book.totalRequests -= 1;
        await book.save();
        return {
            message: 'Request cancelled successfully',
            data: { requestId, bookTitle: book.title }
        };
    }
    async getBookRequests(bookId, ownerId) {
        const book = await this.bookswapSchema.findOne({
            _id: bookId,
            owner: ownerId
        }).populate('requests.user', 'name email avatar');
        if (!book) {
            throw new common_1.NotFoundException('Book not found or you are not the owner');
        }
        return {
            message: 'Book requests retrieved successfully',
            data: {
                book: {
                    _id: book._id,
                    title: book.title,
                    author: book.author,
                    condition: book.condition,
                    image: book.image
                },
                requests: book.requests
            }
        };
    }
};
exports.BookswapService = BookswapService;
exports.BookswapService = BookswapService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(bookswap_schema_1.Bookswap.name)),
    __param(1, (0, mongoose_1.InjectModel)(user_schema_1.User.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model,
        auth_service_1.AuthService])
], BookswapService);
//# sourceMappingURL=bookswap.service.js.map