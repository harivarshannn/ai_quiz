import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Medal, Star, ChevronLeft, Loader2 } from 'lucide-react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

interface LeaderboardEntry {
  id: number;
  name: string;
  current_level: string;
  total_score: number;
}

export default function Leaderboard() {
  const { token } = useAuth();
  const navigate = useNavigate();
  const [leaders, setLeaders] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/quiz/leaderboard', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setLeaders(res.data);
      } catch (error) {
        console.error('Failed to fetch leaderboard:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchLeaderboard();
  }, [token]);

  if (loading) return (
    <div className="min-h-screen bg-surface-950 flex flex-col items-center justify-center text-white">
      <Loader2 className="w-12 h-12 animate-spin text-brand-primary" />
    </div>
  );

  return (
    <div className="min-h-screen bg-surface-950 text-white font-sans relative overflow-hidden p-6 md:p-12">
      <div className="mesh-bg" />
      <div className="noise" />

      <div className="max-w-4xl mx-auto relative z-10">
        <button 
          onClick={() => navigate('/')}
          className="flex items-center space-x-2 text-slate-400 hover:text-white transition-colors mb-12"
        >
          <ChevronLeft className="w-5 h-5" />
          <span className="font-bold text-sm uppercase tracking-widest">Return</span>
        </button>

        <div className="text-center mb-16">
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="w-20 h-20 bg-gradient-to-tr from-yellow-500 to-orange-500 rounded-3xl mx-auto mb-6 flex items-center justify-center shadow-[0_0_40px_rgba(234,179,8,0.3)] glow-primary"
          >
            <Trophy className="w-10 h-10 text-white" />
          </motion.div>
          <h1 className="text-5xl font-black mb-4 font-display">Hall of <span className="text-glow text-yellow-500">Excellence</span></h1>
          <p className="text-slate-400">Top neural navigators in the Stasis Artis simulation.</p>
        </div>

        <div className="space-y-4">
          {leaders.map((leader, index) => (
            <motion.div 
              key={leader.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`
                glass p-6 rounded-2xl flex items-center justify-between border 
                ${index === 0 ? 'bg-yellow-500/10 border-yellow-500/50 scale-105 my-8 shadow-2xl shadow-yellow-500/20' : 
                  index === 1 ? 'bg-slate-300/10 border-slate-300/30' : 
                  index === 2 ? 'bg-orange-700/10 border-orange-700/30' : 'bg-white/5 border-white/5'}
              `}
            >
              <div className="flex items-center space-x-6">
                <div className="text-2xl font-black w-12 text-center text-slate-500">
                  {index === 0 ? <Medal className="w-8 h-8 mx-auto text-yellow-500" /> : 
                   index === 1 ? <Medal className="w-8 h-8 mx-auto text-slate-300" /> : 
                   index === 2 ? <Medal className="w-8 h-8 mx-auto text-amber-700" /> : 
                   `#${index + 1}`}
                </div>
                <div>
                  <h3 className="text-xl font-bold font-display">{leader.name}</h3>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className="text-[10px] uppercase tracking-widest text-brand-primary">{leader.current_level} Level</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center space-x-2 justify-end text-yellow-500">
                  <Star className="w-4 h-4" />
                  <span className="text-3xl font-black tracking-tighter font-display">{leader.total_score}</span>
                </div>
                <p className="text-[10px] uppercase tracking-widest text-slate-500 mt-1">Total Score</p>
              </div>
            </motion.div>
          ))}
          {leaders.length === 0 && (
            <div className="text-center p-12 glass rounded-3xl border border-white/5 text-slate-500">
              No simulations completed yet. Be the first to conquer the grid.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
