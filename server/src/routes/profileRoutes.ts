import express from 'express';
import { getMyProfile, updateProfile } from '../controllers/profileController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

router.get('/me', protect, getMyProfile);
router.post('/', protect, updateProfile);

export default router;
