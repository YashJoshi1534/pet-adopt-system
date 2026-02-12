import mongoose, { Schema, Document } from 'mongoose';

export interface IRefreshToken extends Document {
    token: string;
    user: mongoose.Types.ObjectId;
    expiryDate: Date;
}

const RefreshTokenSchema: Schema = new Schema({
    token: { type: String, required: true },
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    expiryDate: { type: Date, required: true },
});

// Verify matches standard refresh token expiration (e.g. 7 days)
RefreshTokenSchema.statics.verifyExpiration = (token: IRefreshToken) => {
    return token.expiryDate.getTime() < new Date().getTime();
};

export interface IRefreshTokenModel extends mongoose.Model<IRefreshToken> {
    verifyExpiration(token: IRefreshToken): boolean;
}

export default mongoose.model<IRefreshToken, IRefreshTokenModel>('RefreshToken', RefreshTokenSchema);
