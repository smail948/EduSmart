import { Request, Response } from 'express';
import prisma from '../utils/prisma';

export const getQuizzesBySubject = async (req: Request, res: Response) => {
    try {
        const { subjectId } = req.params;
        const quizzes = await prisma.quiz.findMany({
            where: { subjectId },
            include: { questions: true },
        });
        res.json(quizzes);
    } catch (error) {
        res.status(500).json({ error: 'Error fetching quizzes' });
    }
};

export const createQuiz = async (req: Request, res: Response) => {
    try {
        const { title, subjectId, difficulty, questions } = req.body;

        // Create Quiz
        const quiz = await prisma.quiz.create({
            data: {
                title,
                subjectId,
                difficulty,
            },
        });

        // Create Questions
        if (questions && questions.length > 0) {
            await prisma.question.createMany({
                data: questions.map((q: any) => ({
                    ...q,
                    quizId: quiz.id,
                })),
            });
        }

        res.status(201).json(quiz);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error creating quiz' });
    }
};

export const submitQuiz = async (req: Request, res: Response) => {
    try {
        const { quizId, answers } = req.body; // answers: { questionId: selectedOptionIndex }
        const userId = (req as any).user.id;

        const quiz = await prisma.quiz.findUnique({
            where: { id: quizId },
            include: { questions: true },
        });

        if (!quiz) return res.status(404).json({ error: 'Quiz not found' });

        let score = 0;
        const total = quiz.questions.length;

        quiz.questions.forEach((q) => {
            if (answers[q.id] === q.correctAnswer) {
                score++;
            }
        });

        const result = await prisma.quizResult.create({
            data: {
                userId,
                quizId,
                score,
                total,
            },
        });

        // Update user points
        await prisma.user.update({
            where: { id: userId },
            data: { points: { increment: score * 10 } },
        });

        res.json({ result, score, total });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error submitting quiz' });
    }
};
