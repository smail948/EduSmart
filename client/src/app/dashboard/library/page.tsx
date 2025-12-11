'use client';

import { Card } from '@/components/ui/Card';
import { Book, FileText, Video } from 'lucide-react';

export default function LibraryPage() {
    const subjects = [
        { name: 'Mathematics', count: 12, color: 'bg-blue-100 text-blue-600' },
        { name: 'Physics', count: 8, color: 'bg-purple-100 text-purple-600' },
        { name: 'Science', count: 15, color: 'bg-green-100 text-green-600' },
        { name: 'History', count: 5, color: 'bg-orange-100 text-orange-600' },
    ];

    const handleDownload = () => {
        alert("Downloading file... (This is a demo)");
    };

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-[#0F172A]">Library & Summaries</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {subjects.map((sub) => (
                    <Card key={sub.name} className="hover:shadow-md transition-shadow cursor-pointer">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${sub.color}`}>
                            <Book size={20} />
                        </div>
                        <h3 className="font-bold text-lg">{sub.name}</h3>
                        <p className="text-sm text-gray-500">{sub.count} Summaries</p>
                    </Card>
                ))}
            </div>

            <h3 className="text-xl font-bold text-[#0F172A] mt-8">Recent Uploads</h3>
            <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-white border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center text-red-500">
                                <FileText size={20} />
                            </div>
                            <div>
                                <p className="font-medium">Calculus: Derivatives Summary</p>
                                <p className="text-xs text-gray-500">Mathematics • PDF</p>
                            </div>
                        </div>
                        <button
                            onClick={handleDownload}
                            className="text-sm text-[#2563EB] font-medium hover:underline"
                        >
                            Download
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
