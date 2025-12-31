import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

interface OnboardingData {
    niche: string;
    experienceLevel: string;
    goals: string[];
}

const Onboarding = () => {
    const { register, handleSubmit } = useForm<OnboardingData>();
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const onSubmit = async (data: OnboardingData) => {
        setIsLoading(true);
        try {
            await api.post('/profile', {
                ...data,
                platforms: ['YouTube', 'Instagram'], // Default for MVP
                goals: ['Grow Audience'] // Default for MVP
            });
            navigate('/');
        } catch (error) {
            console.error('Onboarding failed', error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4">
            <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-lg">
                <h2 className="text-3xl font-bold text-center mb-8">Tell us about yourself</h2>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <Input
                        label="What is your niche?"
                        placeholder="e.g. Gaming, Beauty, Tech"
                        {...register('niche', { required: true })}
                    />

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Experience Level</label>
                        <select
                            {...register('experienceLevel')}
                            className="w-full px-3 py-2 border rounded-lg"
                        >
                            <option value="Beginner">Beginner (0-1k followers)</option>
                            <option value="Intermediate">Intermediate (1k-100k followers)</option>
                            <option value="Pro">Pro (100k+ followers)</option>
                        </select>
                    </div>

                    <Button type="submit" className="w-full" isLoading={isLoading}>
                        Complete Setup
                    </Button>
                </form>
            </div>
        </div>
    );
};

export default Onboarding;
