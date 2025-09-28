import { BookswapService } from './bookswap.service';
import { PostBookDto } from './bookswap.dto';
import { Response, Request } from 'express';
import { AuthService } from '../auth/auth.service';
export declare class BookswapController {
    private readonly bookswapService;
    private readonly authService;
    constructor(bookswapService: BookswapService, authService: AuthService);
    postBook(bookDto: PostBookDto, file: Express.Multer.File, req: Request, res: Response): Promise<any>;
    getAllBooks(res: Response): Promise<any>;
    getMyBooks(req: Request, res: Response): Promise<any>;
    getMyRequests(req: Request, res: Response): Promise<any>;
    getReceivedRequests(req: Request, res: Response): Promise<any>;
    getBookById(id: string, res: Response): Promise<any>;
    updateBook(id: string, updateData: PostBookDto, req: Request, res: Response): Promise<any>;
    deleteBook(id: string, req: Request, res: Response): Promise<any>;
    requestBook(bookId: string, req: Request, res: Response): Promise<any>;
    handleBookRequest(requestId: string, action: 'accept' | 'decline', req: Request, res: Response): Promise<any>;
    cancelBookRequest(requestId: string, req: Request, res: Response): Promise<any>;
    getBookRequests(bookId: string, req: Request, res: Response): Promise<any>;
}
