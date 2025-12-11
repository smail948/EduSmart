import express from 'express';
import { getSubjects, createSubject, getLessonsBySubject, createLesson, createSummary } from '../controllers/contentController';
import { authenticateToken, authorizeRole } from '../middleware/auth';

const router = express.Router();

router.get('/subjects', getSubjects);
router.post('/subjects', authenticateToken, authorizeRole(['ADMIN']), createSubject);

router.get('/lessons/:subjectId', getLessonsBySubject);
router.post('/lessons', authenticateToken, authorizeRole(['ADMIN']), createLesson);

router.post('/summaries', authenticateToken, authorizeRole(['ADMIN']), createSummary);

export default router;
