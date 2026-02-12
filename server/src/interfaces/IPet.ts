import { Document } from 'mongoose';

export interface IPet extends Document {
    name: string;
    species: string;
    breed?: string;
    age: number;
    description: string;
    imageUrl?: string;
    status: 'available' | 'adopted' | 'pending';
}
