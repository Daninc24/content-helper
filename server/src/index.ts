import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import connectDB from './config/db';
import { connectRedis } from './config/redis';

dotenv.config();

// Connect to Database and Redis
connectDB();
connectRedis();

// Routes
import authRoutes from './routes/authRoutes';
import coachRoutes from './routes/coachRoutes';
import profileRoutes from './routes/profileRoutes';

const app = express();

// Middleware
app.use(helmet());
app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true
}));
app.use(express.json());
app.use(cookieParser());

app.use('/api/auth', authRoutes);
app.use('/api/coach', coachRoutes);
app.use('/api/profile', profileRoutes);

// Base Route
app.get('/', (req, res) => {
    res.send('API is running...');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});
