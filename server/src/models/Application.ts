import mongoose, { Schema } from 'mongoose';
import { IApplication } from '../interfaces/IApplication';

const ApplicationSchema: Schema = new Schema(
    {
        user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
        pet: { type: mongoose.Schema.Types.ObjectId, ref: 'Pet', required: true },
        message: { type: String, required: true },
        status: {
            type: String,
            enum: ['pending', 'approved', 'rejected'],
            default: 'pending',
        },
    },
    { timestamps: true }
);

export default mongoose.model<IApplication>('Application', ApplicationSchema);
