import mongoose, { Document, Schema } from 'mongoose';

export interface ICreatorProfile extends Document {
    userId: mongoose.Types.ObjectId;
    niche: string;
    platforms: string[]; // e.g. ['YouTube', 'Instagram']
    goals: string[]; // e.g. ['Grow Audience', 'Monetize']
    experienceLevel: 'Beginner' | 'Intermediate' | 'Pro';
    createdAt: Date;
}

const creatorProfileSchema = new Schema<ICreatorProfile>({
    userId: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        unique: true,
    },
    niche: {
        type: String,
        required: true,
    },
    platforms: [{
        type: String,
        enum: ['YouTube', 'Instagram', 'TikTok', 'Twitter', 'LinkedIn'],
    }],
    goals: [{
        type: String,
    }],
    experienceLevel: {
        type: String,
        enum: ['Beginner', 'Intermediate', 'Pro'],
        default: 'Beginner',
    },
}, {
    timestamps: true,
});

const CreatorProfile = mongoose.model<ICreatorProfile>('CreatorProfile', creatorProfileSchema);

export default CreatorProfile;
