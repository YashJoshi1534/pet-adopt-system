import { Request, Response } from 'express';
import Application from '../models/Application';
import Pet from '../models/Pet';
import User from '../models/User';
import { IUser } from '../interfaces/IUser';
import { ApiResponse } from '../utils/apiResponse';
import { sendNotificationToToken, sendMulticastNotification } from '../utils/notification';

interface AuthRequest extends Request {
    user?: IUser;
}

export const applyForAdoption = async (req: AuthRequest, res: Response) => {
    const { petId, message } = req.body;

    try {
        if (req.user?.role === 'admin') {
            return ApiResponse.error(res, 'Admins cannot submit adoption applications', 403);
        }

        const pet = await Pet.findById(petId);

        if (!pet) {
            return ApiResponse.error(res, 'Pet not found', 404);
        }

        if (pet.status !== 'available') {
            return ApiResponse.error(res, 'Pet is not available for adoption', 400);
        }

        const existingApplication = await Application.findOne({
            user: req.user?._id,
            pet: petId,
        });

        if (existingApplication) {
            return ApiResponse.error(res, 'You have already applied for this pet', 400);
        }

        const application = await Application.create({
            user: req.user?._id,
            pet: petId,
            message,
        });

        // Notify all admins about the new application
        const admins = await User.find({ role: 'admin' }).select('fcmToken');
        const adminTokens = admins.map(admin => admin.fcmToken).filter(token => token) as string[];

        console.log(`Found ${admins.length} admins.`);
        console.log(`Found ${adminTokens.length} admin tokens:`, adminTokens);

        if (adminTokens.length > 0) {
            await sendMulticastNotification(
                adminTokens,
                'New Adoption Application',
                `A new application has been submitted for ${pet.name}.`
            );
        }

        return ApiResponse.success(res, 'Application submitted successfully', application, 201);
    } catch (error) {
        return ApiResponse.error(res, 'Error processing application', 500);
    }
};

export const getApplications = async (req: AuthRequest, res: Response) => {
    try {
        let applications;

        if (req.user?.role === 'admin') {
            applications = await Application.find({}).populate('user', 'name email').populate('pet', 'name');
        } else {
            applications = await Application.find({ user: req.user?._id }).populate('pet', 'name');
        }

        return ApiResponse.success(res, 'Applications retrieved', applications);
    } catch (error) {
        return ApiResponse.error(res, 'Error fetching applications', 500);
    }
};

export const updateApplicationStatus = async (req: AuthRequest, res: Response) => {
    const { status } = req.body;

    try {
        const application = await Application.findById(req.params.id);

        if (!application) {
            return ApiResponse.error(res, 'Application not found', 404);
        }

        application.status = status;
        await application.save();

        let petName = 'the pet';

        // If approved, update pet status to adopted (or pending)
        if (status === 'approved') {
            const pet = await Pet.findById(application.pet);
            if (pet) {
                pet.status = 'adopted';
                petName = pet.name;
                await pet.save();
            }

            // Send Notification to the User
            const user = await User.findById(application.user);
            if (user && user.fcmToken) {
                await sendNotificationToToken(
                    user.fcmToken,
                    'Application Approved!',
                    `Congratulations! Your application for ${petName} has been approved.`
                );
            }
        } else if (status === 'rejected') {
            // Send Notification to the User
            const user = await User.findById(application.user);
            const pet = await Pet.findById(application.pet);
            petName = pet ? pet.name : 'the pet';

            if (user && user.fcmToken) {
                await sendNotificationToToken(
                    user.fcmToken,
                    'Application Update',
                    `We're sorry, your application for ${petName} was not approved.`
                );
            }
        }

        const populatedApplication = await Application.findById(application._id)
            .populate('user', 'name email')
            .populate('pet', 'name');

        return ApiResponse.success(res, 'Application status updated', populatedApplication);
    } catch (error) {
        return ApiResponse.error(res, 'Error updating application', 500);
    }
};
