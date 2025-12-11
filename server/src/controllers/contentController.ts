import { Request, Response } from 'express';
import prisma from '../utils/prisma';

// Subjects
export const getSubjects = async (req: Request, res: Response) => {
    try {
        const subjects = await prisma.subject.findMany();
        res.json(subjects);
    } catch (error) {
        res.status(500).json({ error: 'Error fetching subjects' });
    }
};

export const createSubject = async (req: Request, res: Response) => {
    try {
        const { name, gradeLevel, description, icon } = req.body;
        const subject = await prisma.subject.create({
            data: { name, gradeLevel, description, icon },
        });
        res.status(201).json(subject);
    } catch (error) {
        res.status(500).json({ error: 'Error creating subject' });
    }
};

// Lessons
export const getLessonsBySubject = async (req: Request, res: Response) => {
    try {
        const { subjectId } = req.params;
        const lessons = await prisma.lesson.findMany({
            where: { subjectId },
            include: { summaries: true },
        });
        res.json(lessons);
    } catch (error) {
        res.status(500).json({ error: 'Error fetching lessons' });
    }
};

export const createLesson = async (req: Request, res: Response) => {
    try {
        const { title, content, subjectId } = req.body;
        const lesson = await prisma.lesson.create({
            data: { title, content, subjectId },
        });
        res.status(201).json(lesson);
    } catch (error) {
        res.status(500).json({ error: 'Error creating lesson' });
    }
};

// Summaries
export const createSummary = async (req: Request, res: Response) => {
    try {
        const { title, fileUrl, fileType, lessonId } = req.body;
        const summary = await prisma.summary.create({
            data: { title, fileUrl, fileType, lessonId },
        });
        res.status(201).json(summary);
    } catch (error) {
        res.status(500).json({ error: 'Error creating summary' });
    }
};
