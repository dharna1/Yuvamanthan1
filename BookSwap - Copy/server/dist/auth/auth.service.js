"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const bcrypt = __importStar(require("bcrypt"));
const crypto = __importStar(require("crypto"));
const mongoose_1 = require("@nestjs/mongoose");
const user_schema_1 = require("../user/user.schema");
const mongoose_2 = require("mongoose");
let AuthService = class AuthService {
    constructor(jwtService, userSchema) {
        this.jwtService = jwtService;
        this.userSchema = userSchema;
        this.otpStore = {};
        this.otpExpiryTime = 600000;
    }
    async register() {
        return true;
    }
    compareUserPassword(password, passwordHash) {
        return bcrypt.compare(password, passwordHash);
    }
    generateUserPassword(password) {
        const saltOrRounds = 10;
        return bcrypt.hash(password, saltOrRounds);
    }
    generateJWTToken(payload, secret = process.env.JWT_SECRET) {
        if (secret) {
            return `Bearer ${this.jwtService.sign(payload, { secret })}`;
        }
        return `Bearer ${this.jwtService.sign(payload)}`;
    }
    decodeAuthToken(authToken) {
        const authTokenArray = authToken.split(' ');
        if (authTokenArray.length > 1) {
            const tokenPayload = this.jwtService.decode(authTokenArray[1]);
            return { token: authTokenArray[1], tokenPayload, fullToken: authToken };
        }
        const tokenPayload = this.jwtService.decode(authToken);
        return { token: authToken, tokenPayload, fullToken: authToken };
    }
    verifyAuthToken(authToken, secret = null) {
        secret = process.env.JWT_SECRET;
        const authTokenArray = authToken.split(' ');
        if (authTokenArray.length > 1) {
            if (secret) {
                return this.jwtService.verify(authTokenArray[1], { secret });
            }
            return this.jwtService.verify(authTokenArray[1]);
        }
        if (secret) {
            return this.jwtService.verify(authToken, { secret });
        }
        return this.jwtService.verify(authToken);
    }
    generateUniqueId() {
        return crypto.randomBytes(16).toString('hex');
    }
    async verifyOtp(email, otp) {
        const otpRecord = this.otpStore[email];
        if (!otpRecord || otpRecord.expiry < Date.now()) {
            return 'OTP expired or invalid';
        }
        if (otpRecord.otp !== otp) {
            return 'Invalid OTP';
        }
        return true;
    }
    async deleteOtp(email) {
        delete this.otpStore[email];
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, mongoose_1.InjectModel)(user_schema_1.User.name)),
    __metadata("design:paramtypes", [jwt_1.JwtService,
        mongoose_2.Model])
], AuthService);
//# sourceMappingURL=auth.service.js.map