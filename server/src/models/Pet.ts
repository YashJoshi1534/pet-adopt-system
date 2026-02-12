import mongoose, { Schema } from 'mongoose';
import { IPet } from '../interfaces/IPet';

const PetSchema: Schema = new Schema(
    {
        name: { type: String, required: true },
        species: { type: String, required: true },
        breed: { type: String },
        age: { type: Number, required: true },
        description: { type: String, required: true },
        imageUrl: { type: String },
        status: { type: String, enum: ['available', 'adopted', 'pending'], default: 'available' },
    },
    { timestamps: true }
);

export default mongoose.model<IPet>('Pet', PetSchema);
