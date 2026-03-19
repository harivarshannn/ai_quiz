import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Users, Zap, TrendingUp, BarChart3, ArrowLeft, Loader2, Shield } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Analytics {
  totalUsers: number;
  totalQuizzes: number;
  avgScore: string;
  domainPopularity: { domain: string; count: string }[];
  levelStats: { level: string; count: string }[];
}

export default function AdminDashboard() {
  const { token } = useAuth();
  const navigate = useNavigate();
  const [data, setData] = useState<Analytics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:5000/api/quiz/analytics', {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => setData(res.data))
    .catch(err => console.error(err))
    .finally(() => setLoading(false));
  }, [token]);

  if (loading) return (
    <div className="min-h-screen bg-surface-950 flex flex-col items-center justify-center text-white p-6">
      <div className="mesh-bg" />
      <Loader2 className="w-12 h-12 animate-spin text-brand-secondary opacity-40" />
      <p className="mt-8 text-[10px] font-black uppercase tracking-[0.5em] text-brand-secondary animate-pulse">Decrypting Records...</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-surface-950 text-white font-sans relative overflow-hidden">
      <div className="noise" />
      <div className="mesh-bg" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12 relative z-10">
        <header className="flex flex-col md:flex-row justify-between items-center mb-16 space-y-8 md:space-y-0">
          <div className="flex items-center space-x-6">
            <button 
              onClick={() => navigate('/')} 
              className="p-3 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 hover:border-white/10 transition-all active:scale-90"
            >
              <ArrowLeft className="w-5 h-5 text-slate-400" />
            </button>
            <div className="flex items-center space-x-4">
              <div className="p-1 bg-white/5 rounded-2xl">
                <img src="/assets/logo.png" alt="Logo" className="w-10 h-10 object-contain rounded-xl opacity-80" />
              </div>
              <div>
                <h1 className="text-3xl font-black tracking-tight text-white font-display">Stasis <span className="text-brand-primary text-glow font-display">Artis</span></h1>
                <div className="flex items-center space-x-2 mt-1">
                  <Shield className="w-3 h-3 text-brand-primary" />
                  <p className="text-[10px] text-slate-500 font-black uppercase tracking-[0.3em]">Analytics Terminal</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <StatCard title="Total Personnel" value={data?.totalUsers || 0} icon={<Users className="w-5 h-5" />} theme="blue" />
          <StatCard title="Simulations Run" value={data?.totalQuizzes || 0} icon={<Zap className="w-5 h-5" />} theme="cyan" />
          <StatCard title="Combat Efficiency" value={data?.avgScore || 0} icon={<TrendingUp className="w-5 h-5" />} theme="purple" />
          <StatCard title="Active Sectors" value={data?.domainPopularity.length || 0} icon={<BarChart3 className="w-5 h-5" />} theme="indigo" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass p-10 rounded-[2.5rem] border border-white/5">
            <div className="flex items-center space-x-3 mb-10">
              <BarChart3 className="w-5 h-5 text-brand-primary" />
              <h3 className="text-sm font-black text-white uppercase tracking-[0.2em] font-display">Domain Popularity Indices</h3>
            </div>
            <div className="space-y-8">
              {data?.domainPopularity.map((domain, idx) => (
                <div key={idx} className="space-y-3">
                  <div className="flex justify-between items-end">
                    <span className="text-sm font-bold text-slate-300 tracking-wide">{domain.domain}</span>
                    <span className="text-[10px] font-black text-brand-primary uppercase tracking-widest">{domain.count} attempts</span>
                  </div>
                  <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${(parseInt(domain.count) / (data.totalQuizzes || 1)) * 100}%` }}
                      transition={{ duration: 1, delay: idx * 0.1 }}
                      className="h-full bg-gradient-to-r from-brand-primary to-brand-accent rounded-full shadow-[0_0_10px_rgba(0,242,255,0.3)]" 
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass p-10 rounded-[2.5rem] border border-white/5">
            <div className="flex items-center space-x-3 mb-10">
              <TrendingUp className="w-5 h-5 text-brand-secondary" />
              <h3 className="text-sm font-black text-white uppercase tracking-[0.2em] font-display">User Level Distribution</h3>
            </div>
            <div className="space-y-6">
               {data?.levelStats.map((stat, idx) => (
                <div key={idx} className="flex items-center justify-between p-6 bg-white/5 border border-white/5 rounded-[1.5rem] group hover:bg-white/10 transition-colors">
                  <div className="flex items-center space-x-5">
                    <div className={`w-2.5 h-2.5 rounded-full ${stat.level === 'Easy' ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]' : 'bg-brand-secondary shadow-[0_0_10px_rgba(112,0,255,0.5)]'}`} />
                    <span className="font-black text-xs uppercase tracking-[0.2em] text-slate-300 group-hover:text-white transition-colors">{stat.level} Level</span>
                  </div>
                  <span className="text-lg font-black text-white font-display tracking-tight">{stat.count} <span className="text-[10px] text-slate-600 font-sans uppercase">Units</span></span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, theme }: { title: string; value: string | number; icon: React.ReactNode; theme: 'blue' | 'cyan' | 'purple' | 'indigo' }) {
  const themes = {
    blue: 'from-blue-500 to-indigo-600 shadow-blue-500/10 text-blue-400',
    cyan: 'from-brand-primary to-brand-accent shadow-brand-primary/10 text-brand-primary',
    purple: 'from-brand-secondary to-purple-800 shadow-brand-secondary/10 text-brand-secondary',
    indigo: 'from-indigo-600 to-brand-secondary shadow-indigo-600/10 text-indigo-400'
  };

  return (
    <motion.div 
      whileHover={{ y: -8 }} 
      className="glass p-8 rounded-[2rem] border border-white/5 relative overflow-hidden group shadow-xl"
    >
      <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${themes[theme]} opacity-5 blur-3xl pointer-events-none group-hover:opacity-10 transition-opacity`} />
      
      <div className={`p-3 rounded-2xl bg-white/5 w-fit mb-6 border border-white/10 ${themes[theme].split(' ').pop()}`}>
        {icon}
      </div>
      <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-1 opacity-70 group-hover:opacity-100 transition-opacity">{title}</p>
      <p className="text-4xl font-black text-white font-display tracking-tight">{value}</p>
    </motion.div>
  );
}
