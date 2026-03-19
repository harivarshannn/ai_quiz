import express from 'express';
import { getNextQuestion, submitAnswer, finishQuiz, getAnalytics } from '../controllers/quizController';
import { authenticateToken } from '../middleware/authMiddleware';

const router = express.Router();

router.get('/next', authenticateToken, getNextQuestion);
router.post('/answer', authenticateToken, submitAnswer);
router.post('/finish', authenticateToken, finishQuiz);
router.get('/analytics', authenticateToken, getAnalytics);

export default router;
