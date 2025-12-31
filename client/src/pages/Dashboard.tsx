import { Link } from 'react-router-dom';
import { FileText, Lightbulb, ArrowRight } from 'lucide-react';

const Dashboard = () => {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-gray-900">Welcome Back, Creator!</h1>
                <p className="text-gray-500 mt-2">Ready to grow your audience today?</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                {/* Quick Action: Content Review */}
                <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
                            <FileText size={24} />
                        </div>
                        <Link to="/review" className="text-blue-600 hover:text-blue-700">
                            <ArrowRight size={20} />
                        </Link>
                    </div>
                    <h3 className="text-xl font-bold mb-2">Review Content</h3>
                    <p className="text-gray-500 mb-4">
                        Get instant AI feedback on your scripts, captions, or video ideas before you post.
                    </p>
                    <Link
                        to="/review"
                        className="block w-full text-center py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
                    >
                        Start Analysis
                    </Link>
                </div>

                {/* Quick Action: Ideas Generator */}
                <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-purple-100 text-purple-600 rounded-lg">
                            <Lightbulb size={24} />
                        </div>
                        <Link to="/ideas" className="text-purple-600 hover:text-purple-700">
                            <ArrowRight size={20} />
                        </Link>
                    </div>
                    <h3 className="text-xl font-bold mb-2">Generate Ideas</h3>
                    <p className="text-gray-500 mb-4">
                        Stuck? Allow our AI to generate 10 viral-worthy video ideas tailored to your niche.
                    </p>
                    <Link
                        to="/ideas"
                        className="block w-full text-center py-2 border border-purple-600 text-purple-600 rounded-lg hover:bg-purple-50 transition-colors"
                    >
                        Get Ideas
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
