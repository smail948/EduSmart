import express from 'express';
import { getDashboardStats } from '../controllers/adminController';
import { authenticateToken, authorizeRole } from '../middleware/auth';

const router = express.Router();

router.get('/stats', authenticateToken, authorizeRole(['ADMIN']), getDashboardStats);

export default router;
