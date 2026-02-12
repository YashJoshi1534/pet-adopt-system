import { Response } from 'express';

export class ApiResponse {
    constructor(
        public success: boolean,
        public message: string,
        public data: any = null,
        public statusCode: number = 200
    ) { }

    static success(res: Response, message: string, data: any = null, statusCode: number = 200) {
        return res.status(statusCode).json(new ApiResponse(true, message, data, statusCode));
    }

    static error(res: Response, message: string, statusCode: number = 400, data: any = null) {
        return res.status(statusCode).json(new ApiResponse(false, message, data, statusCode));
    }
}
