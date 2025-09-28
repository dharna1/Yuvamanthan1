import { JwtService } from '@nestjs/jwt';
import { UserDocument } from 'src/user/user.schema';
import { Model } from 'mongoose';
export declare class AuthService {
    private readonly jwtService;
    private userSchema;
    private otpStore;
    private otpExpiryTime;
    constructor(jwtService: JwtService, userSchema: Model<UserDocument>);
    register(): Promise<any>;
    compareUserPassword(password: any, passwordHash: string): Promise<boolean>;
    generateUserPassword(password: any): any;
    generateJWTToken(payload: any, secret?: string): any;
    decodeAuthToken(authToken: string): any;
    verifyAuthToken(authToken: string, secret?: string): any;
    generateUniqueId(): string;
    verifyOtp(email: string, otp: string): Promise<any>;
    deleteOtp(email: string): Promise<void>;
}
