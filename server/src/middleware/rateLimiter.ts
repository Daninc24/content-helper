import { Request, Response, NextFunction } from 'express';
import redisClient from '../config/redis';

const RATE_LIMIT_WINDOW = 60 * 15; // 15 minutes in seconds
const MAX_REQUESTS = 100; // 100 requests per 15 minutes

export const rateLimiter = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const ip = req.ip || 'unknown';
        const key = `rate_limit:${ip}`;

        const requests = await redisClient.incr(key);

        if (requests === 1) {
            await redisClient.expire(key, RATE_LIMIT_WINDOW);
        }

        if (requests > MAX_REQUESTS) {
            res.status(429).json({ message: 'Too many requests, please try again later.' });
            return;
        }

        next();
    } catch (error) {
        console.error('Rate Limiter Error:', error);
        next(); // Fail open if Redis is down, or choose to fail closed
    }
};
