import { UserService } from './user.service';
import { CreateUserDto, LoginUserDto } from './user.dto';
import { Response, Request } from 'express';
import { AuthService } from 'src/auth/auth.service';
export declare class UserController {
    private readonly userService;
    private readonly authService;
    constructor(userService: UserService, authService: AuthService);
    createUser(userDto: CreateUserDto, file: Express.Multer.File, res: Response, req: Request): Promise<any>;
    loginUser(loginUserDto: LoginUserDto, res: Response): Promise<any>;
    getUserProfile(req: any, res: Response): Promise<Response<any, Record<string, any>>>;
}
