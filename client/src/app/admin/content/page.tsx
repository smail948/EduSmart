import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { FileText, Plus, Upload } from 'lucide-react';

export default function AdminContentPage() {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-800">Content Management</h2>
                <div className="flex gap-3">
                    <Button variant="outline"><Upload size={18} className="mr-2" /> Upload PDF</Button>
                    <Button><Plus size={18} className="mr-2" /> New Lesson</Button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {['Mathematics', 'Physics', 'Science'].map((subject) => (
                    <Card key={subject} className="hover:border-blue-500 cursor-pointer transition-colors">
                        <h3 className="text-lg font-bold mb-2">{subject}</h3>
                        <p className="text-gray-500 text-sm mb-4">12 Lessons • 5 Quizzes</p>
                        <div className="flex -space-x-2">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-xs">
                                    <FileText size={14} />
                                </div>
                            ))}
                            <div className="w-8 h-8 rounded-full bg-gray-100 border-2 border-white flex items-center justify-center text-xs text-gray-500">
                                +4
                            </div>
                        </div>
                    </Card>
                ))}
            </div>

            <Card title="Recent Uploads">
                <div className="space-y-3">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-red-100 text-red-500 rounded-lg flex items-center justify-center">
                                    <FileText size={20} />
                                </div>
                                <div>
                                    <p className="font-medium">Lesson {i}.pdf</p>
                                    <p className="text-xs text-gray-500">Uploaded 2 hours ago</p>
                                </div>
                            </div>
                            <Button variant="outline" size="sm">Edit</Button>
                        </div>
                    ))}
                </div>
            </Card>
        </div>
    );
}
