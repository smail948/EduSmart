'use client';

import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Brain, Clock, Award, ChevronRight } from 'lucide-react';

export default function QuizPage() {
    const quizzes = [
        { id: 1, title: 'Algebra Fundamentals', subject: 'Mathematics', difficulty: 'Easy', time: '15 min', questions: 10 },
        { id: 2, title: 'Newton\'s Laws', subject: 'Physics', difficulty: 'Medium', time: '20 min', questions: 15 },
        { id: 3, title: 'Organic Chemistry', subject: 'Science', difficulty: 'Hard', time: '30 min', questions: 20 },
        { id: 4, title: 'World War II', subject: 'History', difficulty: 'Medium', time: '25 min', questions: 20 },
    ];

    const handleStartQuiz = (title: string) => {
        alert(`Starting quiz: ${title}`);
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-[#0F172A]">Available Quizzes</h2>
                <div className="flex gap-2">
                    <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]">
                        <option>All Subjects</option>
                        <option>Mathematics</option>
                        <option>Physics</option>
                        <option>Science</option>
                    </select>
                    <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]">
                        <option>All Difficulties</option>
                        <option>Easy</option>
                        <option>Medium</option>
                        <option>Hard</option>
                    </select>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {quizzes.map((quiz) => (
                    <Card key={quiz.id} className="hover:border-blue-500 transition-colors">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="text-lg font-bold text-gray-900">{quiz.title}</h3>
                                <p className="text-sm text-gray-500">{quiz.subject}</p>
                            </div>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium 
                    ${quiz.difficulty === 'Easy' ? 'bg-green-100 text-green-700' :
                                    quiz.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                                        'bg-red-100 text-red-700'}`}>
                                {quiz.difficulty}
                            </span>
                        </div>

                        <div className="flex items-center gap-4 text-sm text-gray-600 mb-6">
                            <div className="flex items-center gap-1">
                                <Clock size={16} />
                                <span>{quiz.time}</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <Brain size={16} />
                                <span>{quiz.questions} Questions</span>
                            </div>
                        </div>

                        <Button onClick={() => handleStartQuiz(quiz.title)} className="w-full flex justify-between items-center group">
                            Start Quiz
                            <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </Card>
                ))}
            </div>

            <Card title="Your Recent Results">
                <div className="space-y-4">
                    {[1, 2].map((i) => (
                        <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                                    <Award size={20} />
                                </div>
                                <div>
                                    <p className="font-medium text-sm">Trigonometry Basics</p>
                                    <p className="text-xs text-gray-500">Mathematics • 2 days ago</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="font-bold text-gray-900">8/10</p>
                                <p className="text-xs text-green-600">Passed</p>
                            </div>
                        </div>
                    ))}
                </div>
            </Card>
        </div>
    );
}
