import { useState } from 'react';
import { useForm } from 'react-hook-form';
import api from '../services/api';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { motion } from 'framer-motion';

interface Idea {
    title: string;
    hook: string;
    angle: string;
    cta: string;
}

const IdeasGenerator = () => {
    const { register, handleSubmit } = useForm();
    const [ideas, setIdeas] = useState<Idea[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    const onSubmit = async (data: any) => {
        setIsLoading(true);
        setIdeas([]);
        try {
            const response = await api.post('/coach/ideas', data);
            setIdeas(response.data.ideas || []);
        } catch (error) {
            console.error('Failed to generate ideas', error);
            alert('Failed to generate ideas');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="bg-white p-6 rounded-xl shadow-sm">
                <h2 className="text-2xl font-bold mb-4">Generate Viral Ideas</h2>
                <form onSubmit={handleSubmit(onSubmit)} className="grid md:grid-cols-3 gap-4">
                    <Input
                        label="Niche / Topic"
                        placeholder="e.g. AI News, Vegan Cooking"
                        {...register('niche', { required: true })}
                    />
                    <div className="md:col-span-1">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Platform</label>
                        <select
                            {...register('platform')}
                            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        >
                            <option value="YouTube">YouTube</option>
                            <option value="Instagram">Instagram</option>
                            <option value="TikTok">TikTok</option>
                            <option value="Twitter">Twitter / X</option>
                        </select>
                    </div>
                    <div className="flex items-end">
                        <Button type="submit" className="w-full" isLoading={isLoading}>
                            Generate Ideas
                        </Button>
                    </div>
                </form>
            </div>

            <div className="grid gap-6">
                {ideas.map((idea, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                        className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-indigo-500"
                    >
                        <h3 className="text-xl font-bold mb-2">{idea.title}</h3>
                        <div className="grid md:grid-cols-3 gap-4 text-sm">
                            <div>
                                <span className="font-semibold text-gray-500 block">Hook</span>
                                <p>{idea.hook}</p>
                            </div>
                            <div>
                                <span className="font-semibold text-gray-500 block">Angle</span>
                                <p>{idea.angle}</p>
                            </div>
                            <div>
                                <span className="font-semibold text-gray-500 block">CTA</span>
                                <p>{idea.cta}</p>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default IdeasGenerator;
