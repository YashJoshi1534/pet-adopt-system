import { Request, Response } from 'express';
import User from '../models/User';
import RefreshToken from '../models/RefreshToken';
import generateToken from '../utils/generateToken';
import { ApiResponse } from '../utils/apiResponse';
import { v4 as uuidv4 } from 'uuid';
import jwt from 'jsonwebtoken';

export const registerUser = async (req: Request, res: Response) => {
    const { name, email, password, role } = req.body;

    const userExists = await User.findOne({ email });

    if (userExists) {
        return ApiResponse.error(res, 'User already exists', 400);
    }

    const user = await User.create({
        name,
        email,
        password,
        role: role || 'user',
    });

    if (user) {
        const accessToken = generateToken(user?._id as unknown as string);
        const refreshToken = await createRefreshToken(user?._id as unknown as string);

        // Set Refresh Token as HTTP-Only Cookie
        res.cookie('refreshToken', refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
        });

        return ApiResponse.success(res, 'User registered successfully', {
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            accessToken,
        }, 201);
    } else {
        return ApiResponse.error(res, 'Invalid user data', 400);
    }
};

export const authUser = async (req: Request, res: Response) => {
    const { email, password, fcmToken } = req.body;

    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
        // Enforce Single Session: Invalidate all previous refresh tokens
        await RefreshToken.deleteMany({ user: user?._id });

        // Update FCM Token if provided
        if (fcmToken) {
            user.fcmToken = fcmToken;
            await user.save();
            console.log(`FCM Token updated for user ${user.email}: ${fcmToken}`);
        } else {
            console.log('No FCM Token provided during login.');
        }

        const accessToken = generateToken(user._id as unknown as string);
        const refreshToken = await createRefreshToken(user._id as unknown as string);

        // Set Refresh Token as HTTP-Only Cookie
        res.cookie('refreshToken', refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
        });


        return ApiResponse.success(res, 'Login successful', {
            _id: user?._id,
            name: user?.name,
            email: user?.email,
            role: user?.role,
            accessToken,
        });
    } else {
        return ApiResponse.error(res, 'Invalid email or password', 401);
    }
};

export const refreshToken = async (req: Request, res: Response) => {
    const requestToken = req.cookies.refreshToken; // Read from cookie

    if (!requestToken) {
        return ApiResponse.error(res, 'Refresh Token is required', 403);
    }

    try {
        const refreshToken = await RefreshToken.findOne({ token: requestToken });

        if (!refreshToken) {
            return ApiResponse.error(res, 'Refresh token is not in database', 403);
        }

        if (RefreshToken.verifyExpiration(refreshToken)) {
            await RefreshToken.findByIdAndDelete(refreshToken._id); // Delete expired token
            res.clearCookie('refreshToken');
            return ApiResponse.error(res, 'Refresh token was expired. Please make a new signin request', 403);
        }

        const user = await User.findById(refreshToken.user);
        if (!user) {
            return ApiResponse.error(res, 'User not found', 404);
        }

        const newAccessToken = generateToken(user._id as unknown as string);

        return ApiResponse.success(res, 'Token refreshed', {
            accessToken: newAccessToken,
        });
    } catch (err) {
        return ApiResponse.error(res, 'Internal server error', 500);
    }
};

export const logoutUser = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user?._id;

        if (userId) {
            await RefreshToken.deleteMany({ user: userId });
        }

        res.clearCookie('refreshToken');
        return ApiResponse.success(res, 'Logged out successfully');
    } catch (err) {
        return ApiResponse.error(res, 'Internal server error', 500);
    }
};

// Helper: Create Refresh Token
const createRefreshToken = async (userId: string) => {
    const expiredAt = new Date();
    expiredAt.setSeconds(expiredAt.getSeconds() + 86400 * 7); // 7 days

    const _token = uuidv4();

    const _object = new RefreshToken({
        token: _token,
        user: userId,
        expiryDate: expiredAt.getTime(),
    });

    const refreshToken = await _object.save();
    return refreshToken.token;
};

export const updateFcmToken = async (req: Request, res: Response) => {
    const { fcmToken } = req.body;
    const userId = (req as any).user._id;

    try {
        const user = await User.findById(userId);

        if (user) {
            user.fcmToken = fcmToken;
            await user.save();
            return ApiResponse.success(res, 'FCM Token updated');
        } else {
            return ApiResponse.error(res, 'User not found', 404);
        }
    } catch (error) {
        return ApiResponse.error(res, 'Error updating FCM token', 500);
    }
};
