import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes';
import quizRoutes from './routes/quizRoutes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/quiz', quizRoutes);

// Simple health check
app.get('/', (req, res) => {
  res.send('AI Quiz Platform API is running');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
