import { Card } from '@/components/ui/Card';
import { TrendingUp, Award, Target } from 'lucide-react';

export default function ProgressPage() {
    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-[#0F172A]">My Progress</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-none">
                    <div className="flex items-center gap-3 mb-2">
                        <TrendingUp className="text-blue-100" />
                        <span className="font-medium text-blue-100">Total Score</span>
                    </div>
                    <p className="text-3xl font-bold">1,250 XP</p>
                </Card>

                <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white border-none">
                    <div className="flex items-center gap-3 mb-2">
                        <Award className="text-purple-100" />
                        <span className="font-medium text-purple-100">Achievements</span>
                    </div>
                    <p className="text-3xl font-bold">12 / 50</p>
                </Card>

                <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white border-none">
                    <div className="flex items-center gap-3 mb-2">
                        <Target className="text-green-100" />
                        <span className="font-medium text-green-100">Accuracy</span>
                    </div>
                    <p className="text-3xl font-bold">85%</p>
                </Card>
            </div>

            <Card title="Subject Performance">
                <div className="space-y-4">
                    {[
                        { name: 'Mathematics', score: 85, color: 'bg-blue-500' },
                        { name: 'Physics', score: 70, color: 'bg-purple-500' },
                        { name: 'Science', score: 92, color: 'bg-green-500' },
                    ].map((sub) => (
                        <div key={sub.name}>
                            <div className="flex justify-between text-sm mb-1">
                                <span className="font-medium">{sub.name}</span>
                                <span className="text-gray-500">{sub.score}%</span>
                            </div>
                            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                <div className={`h-full ${sub.color}`} style={{ width: `${sub.score}%` }}></div>
                            </div>
                        </div>
                    ))}
                </div>
            </Card>
        </div>
    );
}
