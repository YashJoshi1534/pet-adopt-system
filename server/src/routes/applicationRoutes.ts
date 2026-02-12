import express from 'express';
import {
    applyForAdoption,
    getApplications,
    updateApplicationStatus,
} from '../controllers/applicationController';
import { protect, admin } from '../middleware/authMiddleware';

const router = express.Router();

router.route('/')
    .post(protect, applyForAdoption)
    .get(protect, getApplications);

router.route('/:id')
    .put(protect, admin, updateApplicationStatus);

export default router;
