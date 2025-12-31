import { useState } from 'react';
import { useForm } from 'react-hook-form';
import api from '../services/api';
import Button from '../components/ui/Button';
import { motion } from 'framer-motion';

interface DiagnosisResult {
    diagnosis: string;
    potential_causes: { cause: string; confidence_score: number }[];
    fixes: string[];
}

const ViewsDropped = () => {
    const { register, handleSubmit } = useForm();
    const [result, setResult] = useState<DiagnosisResult | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const onSubmit = async (data: any) => {
        setIsLoading(true);
        try {
            const response = await api.post('/coach/views-dropped', {
                description: data.description
            });
            setResult(response.data);
        } catch (error) {
            console.error('Analysis failed', error);
            alert('Failed to analyze. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="bg-white p-6 rounded-xl shadow-sm">
                <h2 className="text-2xl font-bold mb-2">Why Did My Views Drop?</h2>
                <p className="text-gray-500 mb-6">Describe the video, when you posted it, and what usually happens vs what happened this time.</p>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <textarea
                        {...register('description', { required: true })}
                        className="w-full h-40 p-4 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        placeholder="e.g. usually my tech reviews get 10k views in 24h, but this one only got 2k. I posted it on Tuesday at 5pm..."
                    />
                    <Button type="submit" isLoading={isLoading}>
                        Analyze Drop
                    </Button>
                </form>
            </div>

            {result && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white p-6 rounded-xl shadow-sm space-y-6 border-l-4 border-red-500"
                >
                    <div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">Diagnosis</h3>
                        <p className="text-gray-700">{result.diagnosis}</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                            <h4 className="font-semibold text-gray-900 mb-3">Potential Causes</h4>
                            <ul className="space-y-3">
                                {result.potential_causes.map((item, i) => (
                                    <li key={i} className="flex justify-between items-center bg-gray-50 p-2 rounded">
                                        <span>{item.cause}</span>
                                        <span className={`text-sm font-bold ${item.confidence_score > 70 ? 'text-red-600' : 'text-yellow-600'
                                            }`}>
                                            {item.confidence_score}% Prob.
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="bg-green-50 p-4 rounded-lg">
                            <h4 className="font-semibold text-green-900 mb-3">Recommended Fixes</h4>
                            <ul className="list-decimal pl-5 space-y-2 text-green-800">
                                {result.fixes.map((fix, i) => (
                                    <li key={i}>{fix}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </motion.div>
            )}
        </div>
    );
};

export default ViewsDropped;
