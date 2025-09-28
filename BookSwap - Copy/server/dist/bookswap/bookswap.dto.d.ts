import { BookCondition } from "./bookswap.enum";
export declare class PostBookDto {
    title: string;
    author: string;
    condition: BookCondition;
    image?: string;
}
export declare class BookRequestDto {
    bookId: string;
    requestId?: string;
    status: string;
    createdAt: Date;
}
