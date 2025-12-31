import { useState } from 'react';
import { useForm } from 'react-hook-form';
import api from '../services/api';
import Button from '../components/ui/Button';
import { clsx } from 'clsx';
import { motion } from 'framer-motion';

interface AnalysisResult {
    score: number;
    strengths: string[];
    weaknesses: string[];
    actionable_tips: string[];
    algorithm_verdict: string;
}

const ContentReview = () => {
    const { register, handleSubmit } = useForm();
    const [result, setResult] = useState<AnalysisResult | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const onSubmit = async (data: any) => {
        setIsLoading(true);
        try {
            const response = await api.post('/coach/analyze', {
                content: data.content,
                inputType: 'text' // simplify for MVP
            });
            setResult(response.data);
        } catch (error) {
            console.error('Analysis failed', error);
            alert('Failed to analyze content');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="bg-white p-6 rounded-xl shadow-sm">
                <h2 className="text-2xl font-bold mb-4">Content Analysis</h2>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Paste your script, caption, or video summary
                        </label>
                        <textarea
                            {...register('content', { required: true })}
                            className="w-full h-40 p-4 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                            placeholder="Paste content here..."
                        />
                    </div>
                    <Button type="submit" isLoading={isLoading}>
                        Analyze Content
                    </Button>
                </form>
            </div>

            {result && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white p-6 rounded-xl shadow-sm space-y-6"
                >
                    <div className="flex items-center justify-between">
                        <h3 className="text-xl font-bold">Analysis Results</h3>
                        <div className={clsx(
                            "px-4 py-2 rounded-full font-bold text-lg",
                            result.score >= 80 ? "bg-green-100 text-green-800" :
                                result.score >= 50 ? "bg-yellow-100 text-yellow-800" :
                                    "bg-red-100 text-red-800"
                        )}>
                            Score: {result.score}/100
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                            <h4 className="font-semibold text-green-700 mb-2">Strengths</h4>
                            <ul className="list-disc pl-5 space-y-1">
                                {result.strengths?.map((item, i) => (
                                    <li key={i}>{item}</li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold text-red-600 mb-2">Weaknesses</h4>
                            <ul className="list-disc pl-5 space-y-1">
                                {result.weaknesses?.map((item, i) => (
                                    <li key={i}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div className="bg-indigo-50 p-4 rounded-lg">
                        <h4 className="font-semibold text-indigo-900 mb-2">Actionable Tips</h4>
                        <ul className="space-y-2">
                            {result.actionable_tips?.map((tip, i) => (
                                <li key={i} className="flex items-start">
                                    <span className="mr-2">•</span>
                                    {tip}
                                </li>
                            ))}
                        </ul>
                    </div>
                </motion.div>
            )}
        </div>
    );
};

export default ContentReview;
