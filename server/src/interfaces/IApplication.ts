import { Document } from 'mongoose';
import { IPet } from './IPet';
import { IUser } from './IUser';

export interface IApplication extends Document {
    pet: IPet['_id'];
    user: IUser['_id'];
    message: string;
    status: 'pending' | 'approved' | 'rejected';
}
