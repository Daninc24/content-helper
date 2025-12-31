import { Request, Response } from 'express';
import CreatorProfile from '../models/CreatorProfile';

// @desc    Get current user's profile
// @route   GET /api/profile/me
// @access  Private
export const getMyProfile = async (req: Request, res: Response) => {
    try {
        const profile = await CreatorProfile.findOne({ userId: req.user?._id });
        if (!profile) {
            res.json(null);
            return;
        }
        res.json(profile);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Create or Update profile
// @route   POST /api/profile
// @access  Private
export const updateProfile = async (req: Request, res: Response) => {
    const { niche, platforms, goals, experienceLevel } = req.body;

    try {
        let profile = await CreatorProfile.findOne({ userId: req.user?._id });

        if (profile) {
            // Update
            profile.niche = niche || profile.niche;
            profile.platforms = platforms || profile.platforms;
            profile.goals = goals || profile.goals;
            profile.experienceLevel = experienceLevel || profile.experienceLevel;

            const updatedProfile = await profile.save();
            res.json(updatedProfile);
        } else {
            // Create
            profile = await CreatorProfile.create({
                userId: req.user?._id,
                niche,
                platforms,
                goals,
                experienceLevel,
            });
            res.status(201).json(profile);
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};
