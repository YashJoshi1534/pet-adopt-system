export interface Pet {
    _id: string;
    name: string;
    species: string;
    breed: string;
    age: number;
    description: string;
    imageUrl?: string;
    status: 'available' | 'adopted' | 'pending';
}

export interface User {
    _id: string;
    name: string;
    email: string;
    role: 'user' | 'admin';
    accessToken: string;
    refreshToken: string;
}

export interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
}

export interface Application {
    _id: string;
    pet: {
        name: string;
    };
    user?: {
        name: string;
        email: string;
    };
    message: string;
    status: 'pending' | 'approved' | 'rejected';
    createdAt: string;
}
