import { Response } from 'express';
import { pool } from '../config/db';
import { generateQuestion, generateExplanation } from '../utils/ai';
import { AuthRequest } from '../middleware/authMiddleware';

export const getNextQuestion = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user.id;
    const { domain, difficulty } = req.query as { domain: string; difficulty: string };

    if (!domain || !difficulty) {
      return res.status(400).json({ error: 'Missing domain or difficulty' });
    }

    let questionData: any = null;
    let newQuestionId: number | null = null;
    
    // Attempt generation up to 3 times to avoid repetition
    for (let attempts = 0; attempts < 3; attempts++) {
      questionData = await generateQuestion(domain, difficulty);
      
      // Check if exact same question already in DB
      const existingQ = await pool.query('SELECT id FROM questions WHERE question = $1', [questionData.question]);
      let qId = null;

      if (existingQ.rows.length > 0) {
        qId = existingQ.rows[0].id;
      } else {
        // insert into questions
        const inserted = await pool.query(
          `INSERT INTO questions (domain, difficulty, question, options, answer) VALUES ($1, $2, $3, $4, $5) RETURNING id`,
          [domain, difficulty, questionData.question, JSON.stringify(questionData.options), questionData.answer]
        );
        qId = inserted.rows[0].id;
      }

      // Check user_questions
      const userQ = await pool.query('SELECT * FROM user_questions WHERE user_id = $1 AND question_id = $2', [userId, qId]);
      if (userQ.rows.length === 0) {
        newQuestionId = qId;
        break; // found an unused question
      }
    }

    if (!newQuestionId) {
      return res.status(500).json({ error: 'Failed to find a unique question after multiple attempts' });
    }

    // Insert as attempted (not yet answered correct)
    await pool.query(
      `INSERT INTO user_questions (user_id, question_id, attempted, correct) VALUES ($1, $2, $3, $4)`,
      [userId, newQuestionId, true, false]
    );

    res.json({
      id: newQuestionId,
      domain,
      difficulty,
      question: questionData.question,
      options: questionData.options
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const submitAnswer = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user.id;
    const { questionId, answer } = req.body;

    const qResult = await pool.query('SELECT * FROM questions WHERE id = $1', [questionId]);
    if (qResult.rows.length === 0) {
      return res.status(404).json({ error: 'Question not found' });
    }
    const question = qResult.rows[0];
    const isCorrect = (question.answer === answer);

    await pool.query(
      'UPDATE user_questions SET correct = $1 WHERE user_id = $2 AND question_id = $3',
      [isCorrect, userId, questionId]
    );

    res.json({ correct: isCorrect, correctAnswer: question.answer });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const finishQuiz = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user.id;
    const { domain, difficulty, score } = req.body;

    // Record quiz result
    await pool.query(
      'INSERT INTO quiz_results (user_id, domain, level, score) VALUES ($1, $2, $3, $4)',
      [userId, domain, difficulty, score]
    );

    // Update user level progress if passed
    const userRes = await pool.query('SELECT * FROM users WHERE id = $1', [userId]);
    const user = userRes.rows[0];

    let newLevel = user.current_level;
    let newScoreField = '';

    if (difficulty === 'Easy' && score >= 7) {
      newLevel = 'Medium';
      await pool.query('UPDATE users SET current_level = $1, easy_score = $2 WHERE id = $3', ['Medium', score, userId]);
    } else if (difficulty === 'Medium' && score >= 5) {
      await pool.query('UPDATE users SET medium_score = $1 WHERE id = $2', [score, userId]);
    }

    res.json({ message: 'Quiz completed', newLevel });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getAnalytics = async (req: AuthRequest, res: Response) => {
  try {
    // Basic admin check (can be improved with roles)
    if (req.user.email !== 'admin@admin.com') {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    const totalUsers = await pool.query('SELECT COUNT(*) as count FROM users');
    const totalQuizzes = await pool.query('SELECT COUNT(*) as count FROM quiz_results');
    const avgScore = await pool.query('SELECT AVG(score) as avg FROM quiz_results');
    const domainPopularity = await pool.query('SELECT domain, COUNT(*) as count FROM quiz_results GROUP BY domain ORDER BY count DESC');
    const levelStats = await pool.query('SELECT level, COUNT(*) as count FROM quiz_results GROUP BY level');

    res.json({
      totalUsers: parseInt(totalUsers.rows[0].count),
      totalQuizzes: parseInt(totalQuizzes.rows[0].count),
      avgScore: parseFloat(avgScore.rows[0].avg || 0).toFixed(2),
      domainPopularity: domainPopularity.rows,
      levelStats: levelStats.rows
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const explainAnswer = async (req: AuthRequest, res: Response) => {
  try {
    const { questionId, userAnswer } = req.body;
    
    const qResult = await pool.query('SELECT * FROM questions WHERE id = $1', [questionId]);
    if (qResult.rows.length === 0) {
      return res.status(404).json({ error: 'Question not found' });
    }
    const question = qResult.rows[0];
    
    const explanation = await generateExplanation(
      question.domain,
      question.question,
      question.options,
      question.answer,
      userAnswer || "No answer provided"
    );

    res.json({ explanation });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getLeaderboard = async (req: AuthRequest, res: Response) => {
  try {
    const result = await pool.query(`
      SELECT users.id, users.name, users.current_level, 
             SUM(quiz_results.score) as total_score
      FROM quiz_results
      JOIN users ON users.id = quiz_results.user_id
      GROUP BY users.id
      ORDER BY total_score DESC
      LIMIT 10
    `);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
};
