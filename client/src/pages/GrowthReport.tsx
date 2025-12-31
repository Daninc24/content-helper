import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
    { name: 'Mon', views: 4000, subs: 10 },
    { name: 'Tue', views: 3000, subs: 5 },
    { name: 'Wed', views: 2000, subs: 8 },
    { name: 'Thu', views: 2780, subs: 12 },
    { name: 'Fri', views: 1890, subs: 15 },
    { name: 'Sat', views: 2390, subs: 20 },
    { name: 'Sun', views: 3490, subs: 25 },
];

const GrowthReport = () => {
    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold">Growth Report</h1>
                <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                    +12% vs last week
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm">
                    <p className="text-gray-500 text-sm">Total Views</p>
                    <p className="text-2xl font-bold mt-1">19,550</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm">
                    <p className="text-gray-500 text-sm">New Subscribers</p>
                    <p className="text-2xl font-bold mt-1">+95</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm">
                    <p className="text-gray-500 text-sm">Engagement Rate</p>
                    <p className="text-2xl font-bold mt-1">4.2%</p>
                </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">
                <h2 className="text-lg font-semibold mb-6">Views Overview</h2>
                <div style={{ width: '100%', height: 300 }}>
                    <ResponsiveContainer>
                        <LineChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            />
                            <Line
                                type="monotone"
                                dataKey="views"
                                stroke="#6366f1"
                                strokeWidth={3}
                                dot={{ r: 4, fill: '#6366f1', strokeWidth: 2, stroke: '#fff' }}
                                activeDot={{ r: 6 }}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default GrowthReport;
