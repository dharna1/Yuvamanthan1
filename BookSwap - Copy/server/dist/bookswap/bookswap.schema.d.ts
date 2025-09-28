import { Document, Types, Schema as MongooseSchema } from 'mongoose';
import { BookCondition, Status } from './bookswap.enum';
export type BookswapDocument = Bookswap & Document;
export declare class Bookswap {
    title: string;
    author: string;
    condition: BookCondition;
    image?: string;
    owner: Types.ObjectId;
    requests: Array<{
        _id?: Types.ObjectId;
        user: Types.ObjectId;
        status: Status;
        createdAt: Date;
    }>;
    totalRequests: number;
}
export declare const BookswapSchema: MongooseSchema<Bookswap, import("mongoose").Model<Bookswap, any, any, any, Document<unknown, any, Bookswap, any, {}> & Bookswap & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Bookswap, Document<unknown, {}, import("mongoose").FlatRecord<Bookswap>, {}, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & import("mongoose").FlatRecord<Bookswap> & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
