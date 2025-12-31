import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import api from '../services/api';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

interface ProfileData {
    niche: string;
    experienceLevel: string;
}

const Settings = () => {
    const { register, handleSubmit, setValue } = useForm<ProfileData>();
    const [isLoading, setIsLoading] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            setIsLoading(true);
            const res = await api.get('/profile/me');
            if (res.data) {
                setValue('niche', res.data.niche);
                setValue('experienceLevel', res.data.experienceLevel);
            }
        } catch (error) {
            console.error('Failed to fetch profile', error);
        } finally {
            setIsLoading(false);
        }
    };

    const onSubmit = async (data: ProfileData) => {
        try {
            setIsSaving(true);
            await api.post('/profile', {
                ...data,
                platforms: ['YouTube', 'Instagram'], // Keep defaults for now or add UI
                goals: ['Grow Audience']
            });
            alert('Settings saved successfully!');
        } catch (error) {
            console.error('Failed to update profile', error);
            alert('Failed to save settings.');
        } finally {
            setIsSaving(false);
        }
    };

    if (isLoading) return <div>Loading settings...</div>;

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <h1 className="text-2xl font-bold">Settings</h1>

            <div className="bg-white p-6 rounded-xl shadow-sm">
                <h2 className="text-lg font-semibold mb-4">Creator Profile</h2>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <Input
                        label="Your Niche"
                        {...register('niche', { required: true })}
                    />

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Experience Level</label>
                        <select
                            {...register('experienceLevel')}
                            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
                        >
                            <option value="Beginner">Beginner</option>
                            <option value="Intermediate">Intermediate</option>
                            <option value="Pro">Pro</option>
                        </select>
                    </div>

                    <Button type="submit" isLoading={isSaving}>
                        Save Changes
                    </Button>
                </form>
            </div>
        </div>
    );
};

export default Settings;
