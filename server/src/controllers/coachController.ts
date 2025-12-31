import { Request, Response } from 'express';
import CreatorProfile from '../models/CreatorProfile';
import {
    analyzeContentService,
    generateIdeasService,
    generateHooksService
} from '../services/aiService';

// @desc    Analyze content
// @route   POST /api/coach/analyze
// @access  Private
const analyzeContent = async (req: Request, res: Response) => {
    try {
        const { content, inputType } = req.body;

        // Fetch user profile
        const profile = await CreatorProfile.findOne({ userId: req.user?._id });

        const context = {
            userTier: req.user?.tier,
            niche: profile?.niche || 'General',
            experienceLevel: profile?.experienceLevel || 'Beginner',
            goals: profile?.goals || [],
        };

        const result = await analyzeContentService(content, context);
        res.json(result);
    } catch (error) {
        res.status(500).json({ message: 'AI Analysis Failed' });
    }
};

// @desc    Generate ideas
// @route   POST /api/coach/ideas
// @access  Private
const generateIdeas = async (req: Request, res: Response) => {
    try {
        const { niche, platform } = req.body;
        const context = { userTier: req.user?.tier };

        const result = await generateIdeasService(niche, platform, context);
        res.json(result);
    } catch (error) {
        res.status(500).json({ message: 'Idea Generation Failed' });
    }
};

// @desc    Generate hooks
// @route   POST /api/coach/hooks
// @access  Private
const generateHooks = async (req: Request, res: Response) => {
    try {
        const { topic, platform } = req.body;
        const result = await generateHooksService(topic, platform);
        res.json(result);
    } catch (error) {
        res.status(500).json({ message: 'Hook Generation Failed' });
    }
};

// @desc    Analyze why views dropped
// @route   POST /api/coach/views-dropped
// @access  Private
// @ts-ignore
const analyzeViewsDropped = async (req: Request, res: Response) => {
    try {
        const { description } = req.body;

        const profile = await CreatorProfile.findOne({ userId: req.user?._id });
        const context = {
            niche: profile?.niche,
            experience: profile?.experienceLevel
        };

        const { analyzeViewsDroppedService } = await import('../services/aiService');
        const result = await analyzeViewsDroppedService(description, context);
        res.json(result);
    } catch (error) {
        res.status(500).json({ message: 'Analysis Failed' });
    }
};

export {
    analyzeContent,
    generateIdeas,
    generateHooks,
    analyzeViewsDropped,
};
