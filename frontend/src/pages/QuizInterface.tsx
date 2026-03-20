import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle, Award, ChevronRight, Loader2 } from 'lucide-react';

interface Question {
  id: number;
  question: string;
  options: string[];
}

export default function QuizInterface() {
  const { domain, difficulty } = useParams();
  const { token } = useAuth();
  const navigate = useNavigate();
  
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [correctAnswer, setCorrectAnswer] = useState<string | null>(null);
  const [explanation, setExplanation] = useState<string | null>(null);
  const [explaining, setExplaining] = useState(false);
  const [cheatWarnings, setCheatWarnings] = useState(0);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(true);
  const [finished, setFinished] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const TOTAL_QUESTIONS = 10;

  const fetchNextQuestion = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`http://localhost:5000/api/quiz/next?domain=${domain}&difficulty=${difficulty}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCurrentQuestion(res.data);
      setSelectedOption(null);
      setIsAnswered(false);
      setIsCorrect(null);
      setCorrectAnswer(null);
      setExplanation(null);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNextQuestion();
  }, [domain, difficulty, token]);

  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden && !finished && currentQuestion && !isAnswered) {
        setCheatWarnings(prev => prev + 1);
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, [finished, currentQuestion, isAnswered]);

  const fetchExplanation = async () => {
    if (!currentQuestion) return;
    setExplaining(true);
    try {
      const res = await axios.post('http://localhost:5000/api/quiz/explain', {
        questionId: currentQuestion.id,
        userAnswer: selectedOption !== null ? currentQuestion.options[selectedOption] : null
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setExplanation(res.data.explanation);
    } catch (err) {
      console.error(err);
      setExplanation('Neural link severed. Unable to generate explanation.');
    } finally {
      setExplaining(false);
    }
  };

  const handleNext = async () => {
    if (currentIndex < TOTAL_QUESTIONS - 1) {
      setCurrentIndex(currentIndex + 1);
      fetchNextQuestion();
    } else {
      setFinished(true);
      await axios.post('http://localhost:5000/api/quiz/finish', {
        domain,
        difficulty,
        score
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
    }
  };

  const checkAnswer = async (idx: number) => {
    if (isAnswered || !currentQuestion) return;
    setSubmitting(true);
    setSelectedOption(idx);
    
    try {
      const selectedText = currentQuestion.options[idx];
      const res = await axios.post('http://localhost:5000/api/quiz/answer', {
        questionId: currentQuestion.id,
        answer: selectedText
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setIsCorrect(res.data.correct);
      setCorrectAnswer(res.data.correctAnswer);
      setIsAnswered(true);
      if (res.data.correct) setScore(prev => prev + 1);
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading && currentIndex === 0) return (
    <div className="min-h-screen bg-surface-950 flex flex-col items-center justify-center text-white p-6">
      <div className="mesh-bg" />
      <div className="relative">
        <Loader2 className="w-16 h-16 animate-spin text-brand-primary opacity-50" />
        <div className="absolute inset-0 blur-xl bg-brand-primary/20 animate-pulse" />
      </div>
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ repeat: Infinity, duration: 1.5, repeatType: "reverse" }}
        className="mt-8 text-xs font-black uppercase tracking-[0.5em] text-brand-primary"
      >
        Initializing AI Core...
      </motion.p>
      <p className="mt-4 text-slate-500 text-sm font-medium">Generating unique {domain} challenges</p>
    </div>
  );

  if (finished) return (
    <div className="min-h-screen bg-surface-950 flex flex-col items-center justify-center text-white p-6 relative overflow-hidden">
      <div className="mesh-bg" />
      <div className="noise" />
      
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }} 
        animate={{ scale: 1, opacity: 1 }}
        className="glass p-12 rounded-[3rem] max-w-lg w-full text-center relative z-10"
      >
        <div className="w-24 h-24 bg-gradient-to-tr from-brand-primary to-brand-secondary rounded-3xl mx-auto mb-8 flex items-center justify-center shadow-2xl glow-primary">
          <Award className="w-12 h-12 text-white" />
        </div>
        
        <h2 className="text-4xl font-black mb-2 font-display">Simulation <span className="text-glow text-brand-primary">Complete</span></h2>
        <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-10">Neural Evaluation Results</p>
        
        <div className="bg-white/5 rounded-3xl p-8 border border-white/5 mb-10">
          <p className="text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Final Efficiency</p>
          <p className="text-7xl font-black text-white font-display">
            {Math.round((score / TOTAL_QUESTIONS) * 100)}<span className="text-2xl text-brand-primary">%</span>
          </p>
          <p className="mt-4 text-slate-400 font-medium">Verified {score} of {TOTAL_QUESTIONS} logical patterns</p>
        </div>

        <button 
          onClick={() => navigate('/')}
          className="w-full py-5 rounded-2xl bg-gradient-to-r from-brand-primary to-brand-secondary font-black text-xs uppercase tracking-[0.3em] text-white hover:glow-primary transition-all active:scale-95"
        >
          Return to Command Center
        </button>
      </motion.div>
    </div>
  );

  return (
    <div className="min-h-screen bg-surface-950 text-white font-sans relative overflow-hidden pb-20">
      <div className="mesh-bg" />
      <div className="noise" />

      <div className="max-w-4xl mx-auto px-6 pt-12 relative z-10">
        <header className="flex justify-between items-center mb-16">
          <div className="flex items-center space-x-6">
            <div className="p-1 bg-white/5 rounded-2xl border border-white/10">
              <img src="/assets/logo.png" alt="Logo" className="w-10 h-10 object-contain rounded-xl opacity-80" />
            </div>
            <div>
              <h2 className="text-xl font-black text-white tracking-tight flex items-center font-display">
                {domain} <span className="text-brand-primary ml-2">SIMULATION</span>
              </h2>
              <div className="flex items-center space-x-2 mt-1">
                <div className={`w-1.5 h-1.5 rounded-full ${difficulty === 'Easy' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-brand-secondary shadow-[0_0_8px_rgba(112,0,255,0.5)]'}`} />
                <p className="text-[10px] text-slate-500 font-black uppercase tracking-[0.2em]">{difficulty} Level</p>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-4">
             {cheatWarnings > 0 && (
               <div className="bg-red-500/10 border border-red-500/30 px-4 py-2 rounded-xl backdrop-blur-md animate-pulse">
                  <p className="text-[10px] font-black text-red-500 uppercase tracking-widest leading-none mb-1">Warning</p>
                  <p className="text-sm font-black text-red-400 tracking-tighter leading-none">{cheatWarnings} Violations</p>
               </div>
             )}
             <div className="bg-white/5 border border-white/5 px-4 py-2 rounded-xl backdrop-blur-md">
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none mb-1">Score</p>
                <p className="text-sm font-black text-brand-primary tracking-tighter leading-none">{score}</p>
             </div>
             <div className="bg-white/5 border border-white/5 px-4 py-2 rounded-xl backdrop-blur-md">
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none mb-1">Progress</p>
                <p className="text-sm font-black text-white tracking-tighter leading-none">{currentIndex + 1}<span className="text-slate-600">/</span>{TOTAL_QUESTIONS}</p>
             </div>
          </div>
        </header>

        {/* Progress Bar */}
        <div className="w-full h-1 bg-white/5 rounded-full mb-16 overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${((currentIndex + 1) / TOTAL_QUESTIONS) * 100}%` }}
            className="h-full bg-gradient-to-r from-brand-primary to-brand-secondary shadow-[0_0_10px_rgba(0,242,255,0.3)]"
          />
        </div>

        <AnimatePresence mode="wait">
          {!loading && currentQuestion ? (
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-12"
            >
              <div className="space-y-4">
                 <p className="text-[10px] font-black text-brand-primary uppercase tracking-[0.4em] mb-4 opacity-70 font-display">Logical Challenge {currentIndex + 1}</p>
                 <h3 className="text-3xl font-bold leading-tight text-white/90 tracking-tight font-display">{currentQuestion.question}</h3>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {currentQuestion.options.map((option, idx) => (
                  <motion.button
                    key={idx}
                    whileHover={!isAnswered && !submitting ? { x: 5 } : {}}
                    disabled={isAnswered || submitting}
                    onClick={() => checkAnswer(idx)}
                    className={`
                      group w-full p-6 rounded-2xl text-left border transition-all relative overflow-hidden
                      ${!isAnswered ? 'bg-white/5 border-white/5 hover:bg-white/10' : 
                        currentQuestion.options[idx] === correctAnswer ? 'bg-emerald-500/10 border-emerald-500/50' : 
                        selectedOption === idx ? 'bg-red-500/10 border-red-500/50' : 'bg-white/5 border-white/5 opacity-50'}
                    `}
                  >
                    <div className="flex items-center space-x-4 relative z-10">
                      <div className={`
                        w-10 h-10 rounded-xl flex items-center justify-center font-black text-xs transition-colors
                        ${!isAnswered ? 'bg-white/5 text-slate-400 group-hover:bg-brand-primary/20 group-hover:text-brand-primary' : 
                          currentQuestion.options[idx] === correctAnswer ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30' : 
                          selectedOption === idx ? 'bg-red-500 text-white' : 'bg-white/5 text-slate-600'}
                      `}>
                        {String.fromCharCode(65 + idx)}
                      </div>
                      <span className={`text-base font-medium ${isAnswered && currentQuestion.options[idx] === correctAnswer ? 'text-white' : 'text-slate-300 group-hover:text-white'}`}>
                        {option}
                      </span>
                      {isAnswered && currentQuestion.options[idx] === correctAnswer && <CheckCircle2 className="w-5 h-5 text-emerald-500 ml-auto" />}
                      {isAnswered && selectedOption === idx && currentQuestion.options[idx] !== correctAnswer && <XCircle className="w-5 h-5 text-red-500 ml-auto" />}
                    </div>
                  </motion.button>
                ))}
              </div>

              <AnimatePresence>
                {isAnswered && (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-8"
                  >
                    <div className={`p-8 rounded-3xl ${isCorrect ? 'bg-emerald-500/5 border-emerald-500/10' : 'bg-red-500/5 border-red-500/10'}`}>
                      <div className="flex items-center space-x-2 mb-3">
                        <div className={`w-1.5 h-1.5 rounded-full ${isCorrect ? 'bg-emerald-500' : 'bg-red-500'}`} />
                        <p className={`text-[10px] font-black uppercase tracking-widest ${isCorrect ? 'text-emerald-500' : 'text-red-500'}`}>
                          {isCorrect ? 'Neural Signature Verified' : 'Logic Discrepancy Detected'}
                        </p>
                      </div>
                      <p className="text-slate-400 text-sm leading-relaxed mb-4">
                        {isCorrect ? 'Excellent. Your logical pattern matches the expected AI output.' : `Incorrect. The correct neural mapping for this challenge was: ${correctAnswer}`}
                      </p>

                      {!explanation ? (
                        <button 
                          onClick={fetchExplanation}
                          disabled={explaining}
                          className="px-4 py-2 mt-2 bg-brand-primary/10 border border-brand-primary/20 hover:bg-brand-primary/20 text-brand-primary text-[10px] font-black uppercase tracking-widest rounded-lg transition-colors flex items-center space-x-2"
                        >
                          {explaining ? <Loader2 className="w-3 h-3 animate-spin" /> : null}
                          <span>{explaining ? 'Analyzing...' : 'Generate AI Explanation'}</span>
                        </button>
                      ) : (
                        <motion.div 
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="mt-4 p-4 border-l-2 border-brand-primary bg-white/5 rounded-r-xl"
                        >
                          <p className="text-[10px] font-black text-brand-primary uppercase tracking-[0.2em] mb-2">Llama 3.1 Analysis</p>
                          <p className="text-sm font-medium text-slate-300 leading-relaxed">{explanation}</p>
                        </motion.div>
                      )}
                    </div>

                    <button
                      onClick={handleNext}
                      className="w-full py-5 rounded-2xl bg-white text-surface-950 font-black text-xs uppercase tracking-[0.4em] hover:bg-brand-primary hover:glow-primary transition-all flex items-center justify-center space-x-3 active:scale-[0.98]"
                    >
                      <span>Proceed to next pulse</span>
                      <ChevronRight className="w-4 h-4 translate-y-[0.5px]" />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20">
               <Loader2 className="w-12 h-12 animate-spin text-brand-primary opacity-30" />
               <p className="mt-6 text-[10px] font-black text-slate-500 uppercase tracking-widest">Awaiting Pulse...</p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
