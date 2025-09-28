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
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookswapSchema = exports.Bookswap = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const bookswap_enum_1 = require("./bookswap.enum");
const class_validator_1 = require("class-validator");
const RequestSchema = new mongoose_2.Schema({
    user: { type: mongoose_2.Types.ObjectId, ref: 'User', required: true },
    status: { type: String, enum: Object.values(bookswap_enum_1.Status), default: bookswap_enum_1.Status.PENDING },
    createdAt: { type: Date, default: Date.now }
});
let Bookswap = class Bookswap {
};
exports.Bookswap = Bookswap;
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Bookswap.prototype, "title", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Bookswap.prototype, "author", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, enum: bookswap_enum_1.BookCondition, required: true }),
    __metadata("design:type", String)
], Bookswap.prototype, "condition", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], Bookswap.prototype, "image", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'User', required: true }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], Bookswap.prototype, "owner", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [RequestSchema], default: [] }),
    __metadata("design:type", Array)
], Bookswap.prototype, "requests", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], Bookswap.prototype, "totalRequests", void 0);
exports.Bookswap = Bookswap = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], Bookswap);
exports.BookswapSchema = mongoose_1.SchemaFactory.createForClass(Bookswap);
//# sourceMappingURL=bookswap.schema.js.map