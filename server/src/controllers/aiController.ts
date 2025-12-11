import { Request, Response } from 'express';
// import OpenAI from 'openai'; // Uncomment when you have the package installed
import prisma from '../utils/prisma';

// Mock OpenAI for now to avoid errors if package is missing or key is invalid
const openai = {
    chat: {
        completions: {
            create: async (params: any) => {
                return {
                    choices: [
                        {
                            message: {
                                content: "This is a mock response from SmartCoder AI. I can help you with your studies!",
                            },
                        },
                    ],
                };
            },
        },
    },
};

export const chatWithAI = async (req: Request, res: Response) => {
    try {
        const { message, context } = req.body;
        const userId = (req as any).user.id;

        // Construct prompt based on context (summary, lesson, etc.)
        const systemPrompt = `You are SmartCoder, an intelligent educational assistant for Algerian middle and high school students.
    Your goal is to help students understand lessons, solve exercises, and prepare for exams (BEM, BAC).
    Be encouraging, clear, and concise. Use emojis occasionally.`;

        const response = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: message },
            ],
        });

        const aiMessage = response.choices[0].message.content;

        // Save chat log
        await prisma.chatLog.create({
            data: {
                userId,
                message,
                response: aiMessage || "",
            },
        });

        res.json({ message: aiMessage });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error processing AI request' });
    }
};
