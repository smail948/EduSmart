import { Card } from '@/components/ui/Card';
import { BookOpen, CheckCircle, Clock } from 'lucide-react';

export default function Dashboard() {
    const stats = [
        { label: 'Lessons Completed', value: '12', icon: CheckCircle, color: 'text-green-500', bg: 'bg-green-100' },
        { label: 'Study Hours', value: '24h', icon: Clock, color: 'text-blue-500', bg: 'bg-blue-100' },
        { label: 'Summaries Read', value: '8', icon: BookOpen, color: 'text-purple-500', bg: 'bg-purple-100' },
    ];

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-[#0F172A]">Welcome back, Student! 👋</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((stat) => (
                    <Card key={stat.label} className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${stat.bg} ${stat.color}`}>
                            <stat.icon size={24} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">{stat.label}</p>
                            <p className="text-2xl font-bold text-[#0F172A]">{stat.value}</p>
                        </div>
                    </Card>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card title="Recent Activity">
                    <div className="space-y-4">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                <div className="flex items-center gap-3">
                                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                    <div>
                                        <p className="font-medium text-sm">Completed Math Quiz</p>
                                        <p className="text-xs text-gray-500">2 hours ago</p>
                                    </div>
                                </div>
                                <span className="text-sm font-bold text-green-600">85%</span>
                            </div>
                        ))}
                    </div>
                </Card>

                <Card title="Recommended for You">
                    <div className="space-y-4">
                        {[1, 2].map((i) => (
                            <div key={i} className="p-3 border border-gray-100 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                                <p className="font-medium text-[#2563EB]">Physics: Newton's Laws</p>
                                <p className="text-xs text-gray-500 mt-1">Based on your recent quiz results</p>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
        </div>
    );
}
