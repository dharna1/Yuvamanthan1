export declare class CreateUserDto {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
    avatar?: string;
}
export declare class LoginUserDto {
    email: string;
    password: string;
}
