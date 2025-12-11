import { Card } from '@/components/ui/Card';
import { Users, BookOpen, MessageSquare, TrendingUp } from 'lucide-react';

export default function AdminDashboard() {
    const stats = [
        { label: 'Total Students', value: '1,234', icon: Users, color: 'bg-blue-500' },
        { label: 'Total Lessons', value: '450', icon: BookOpen, color: 'bg-green-500' },
        { label: 'AI Interactions', value: '8.5k', icon: MessageSquare, color: 'bg-purple-500' },
        { label: 'Revenue', value: '$12,450', icon: TrendingUp, color: 'bg-orange-500' },
    ];

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold text-gray-800">Dashboard Overview</h2>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">Download Report</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat) => (
                    <Card key={stat.label} className="border-none shadow-md">
                        <div className="flex items-center gap-4">
                            <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-white ${stat.color}`}>
                                <stat.icon size={24} />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">{stat.label}</p>
                                <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card title="Recent Registrations">
                    <div className="space-y-4">
                        {[1, 2, 3, 4, 5].map((i) => (
                            <div key={i} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-xs font-bold text-gray-600">
                                        U{i}
                                    </div>
                                    <div>
                                        <p className="font-medium text-sm">Student Name {i}</p>
                                        <p className="text-xs text-gray-500">student{i}@example.com</p>
                                    </div>
                                </div>
                                <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">Active</span>
                            </div>
                        ))}
                    </div>
                </Card>

                <Card title="System Performance">
                    <div className="space-y-6">
                        <div>
                            <div className="flex justify-between text-sm mb-1">
                                <span>Server Load</span>
                                <span className="font-bold">45%</span>
                            </div>
                            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div className="h-full bg-blue-500 w-[45%]"></div>
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between text-sm mb-1">
                                <span>Database Usage</span>
                                <span className="font-bold">62%</span>
                            </div>
                            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div className="h-full bg-green-500 w-[62%]"></div>
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between text-sm mb-1">
                                <span>AI API Quota</span>
                                <span className="font-bold">88%</span>
                            </div>
                            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div className="h-full bg-orange-500 w-[88%]"></div>
                            </div>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
}
