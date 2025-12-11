import { Request, Response } from 'express';
import prisma from '../utils/prisma';

export const getDashboardStats = async (req: Request, res: Response) => {
    try {
        const userCount = await prisma.user.count();
        const quizCount = await prisma.quiz.count();
        const subjectCount = await prisma.subject.count();
        const chatCount = await prisma.chatLog.count();

        // Mock daily stats for charts
        const dailyStats = [
            { name: 'Mon', users: 40, quizzes: 24 },
            { name: 'Tue', users: 30, quizzes: 13 },
            { name: 'Wed', users: 20, quizzes: 98 },
            { name: 'Thu', users: 27, quizzes: 39 },
            { name: 'Fri', users: 18, quizzes: 48 },
            { name: 'Sat', users: 23, quizzes: 38 },
            { name: 'Sun', users: 34, quizzes: 43 },
        ];

        res.json({
            counts: {
                users: userCount,
                quizzes: quizCount,
                subjects: subjectCount,
                chats: chatCount,
            },
            charts: {
                daily: dailyStats,
            },
        });
    } catch (error) {
        res.status(500).json({ error: 'Error fetching stats' });
    }
};
