import express from 'express';
import { getQuizzesBySubject, createQuiz, submitQuiz } from '../controllers/quizController';
import { authenticateToken, authorizeRole } from '../middleware/auth';

const router = express.Router();

router.get('/subject/:subjectId', authenticateToken, getQuizzesBySubject);
router.post('/', authenticateToken, authorizeRole(['ADMIN']), createQuiz);
router.post('/submit', authenticateToken, submitQuiz);

export default router;
