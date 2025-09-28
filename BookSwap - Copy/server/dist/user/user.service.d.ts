import { UserDocument } from "./user.schema";
import { Model } from "mongoose";
import { CreateUserDto, LoginUserDto } from "./user.dto";
import { JwtService } from "@nestjs/jwt";
export declare class UserService {
    private userSchema;
    private readonly jwtService;
    constructor(userSchema: Model<UserDocument>, jwtService: JwtService);
    createUser(createDto: CreateUserDto): Promise<any>;
    loginUser(loginDto: LoginUserDto): Promise<any>;
    getUserProfile(userId: string): Promise<any>;
}
