import express from 'express';
import {
    analyzeContent,
    generateIdeas,
    generateHooks,
    analyzeViewsDropped
} from '../controllers/coachController';
import { protect } from '../middleware/authMiddleware';
import { rateLimiter } from '../middleware/rateLimiter';

const router = express.Router();

router.post('/analyze', protect, rateLimiter, analyzeContent);
router.post('/ideas', protect, rateLimiter, generateIdeas);
router.post('/hooks', protect, rateLimiter, generateHooks);
// @ts-ignore
router.post('/views-dropped', protect, rateLimiter, analyzeViewsDropped);

export default router;
