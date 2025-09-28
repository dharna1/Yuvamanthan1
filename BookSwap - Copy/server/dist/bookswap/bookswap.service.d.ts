import { BookswapDocument } from "./bookswap.schema";
import { Model } from "mongoose";
import { UserDocument } from "src/user/user.schema";
import { PostBookDto } from "./bookswap.dto";
import { AuthService } from "src/auth/auth.service";
import { Request, Response } from "express";
export declare class BookswapService {
    private bookswapSchema;
    private userSchema;
    private readonly authService;
    constructor(bookswapSchema: Model<BookswapDocument>, userSchema: Model<UserDocument>, authService: AuthService);
    postBook(bookDto: PostBookDto, userId: string): Promise<any>;
    getAllBooks(): Promise<any>;
    getMyBooks(userId: string): Promise<any>;
    getBookById(bookId: string): Promise<any>;
    updateBook(bookId: string, userId: string, updateData: Partial<PostBookDto>): Promise<any>;
    deleteBook(bookId: string, userId: string): Promise<any>;
    extractUserIdFromToken(req: Request, res: Response): Promise<string | null>;
    requestBook(bookId: string, userId: string): Promise<any>;
    handleBookRequest(requestId: string, action: 'accept' | 'decline', ownerId: string): Promise<any>;
    getMyRequests(userId: string): Promise<any>;
    getReceivedRequests(userId: string): Promise<any>;
    cancelBookRequest(requestId: string, userId: string): Promise<any>;
    getBookRequests(bookId: string, ownerId: string): Promise<any>;
}
