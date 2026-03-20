import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LogOut, Code, User, Award } from 'lucide-react';

const DOMAINS = ['HTML', 'CSS', 'JavaScript', 'Java', 'C++'];

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-surface-950 font-sans relative overflow-hidden">
      {/* Background Decor */}
      <div className="noise" />
      <div className="mesh-bg" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-10 relative z-10">
        <header className="flex flex-col md:flex-row justify-between items-center mb-16 space-y-8 md:space-y-0">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-6"
          >
            <div className="p-1 bg-gradient-to-tr from-brand-primary to-brand-secondary rounded-2xl shadow-lg glow-primary">
              <img src="/assets/logo.png" alt="Logo" className="w-12 h-12 rounded-[0.9rem] bg-surface-900 p-1.5" />
            </div>
            <div>
              <h1 className="text-3xl font-black text-white tracking-tight font-display">
                Stasis <span className="text-brand-primary text-glow font-display">Artis</span>
              </h1>
              <p className="text-slate-500 text-[10px] font-bold uppercase tracking-[0.4em] opacity-60">Control Interface</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center bg-white/5 backdrop-blur-md border border-white/5 rounded-full px-6 py-3 space-x-6"
          >
            <div className="flex items-center space-x-3 group cursor-pointer">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-accent to-brand-secondary flex items-center justify-center p-[1px]">
                <div className="w-full h-full rounded-full bg-surface-900 flex items-center justify-center">
                  <User className="w-4 h-4 text-brand-primary opacity-70" />
                </div>
              </div>
              <span className="text-slate-300 font-bold text-sm tracking-wide group-hover:text-white transition-colors">{user?.name}</span>
            </div>
            <div className="w-px h-4 bg-white/10" />
            <button 
              onClick={logout} 
              className="flex items-center space-x-2 text-slate-400 hover:text-red-400 transition-all group active:scale-90"
            >
              <LogOut className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              <span className="text-xs font-black uppercase tracking-widest">Exit</span>
            </button>
          </motion.div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 items-start">
          {/* Progress Sidebar */}
          <motion.aside 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-1 space-y-8"
          >
            <div className="glass rounded-[2rem] p-8 relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/10 blur-3xl pointer-events-none" />
               
               <div className="flex items-center space-x-3 mb-8">
                <Award className="w-5 h-5 text-brand-primary" />
                <h3 className="text-sm font-black text-white uppercase tracking-[0.2em] font-display">Operational Status</h3>
               </div>

               <div className="space-y-6">
                 <div className="bg-white/5 rounded-2xl p-5 border border-white/5">
                   <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Rank Progression</p>
                   <p className="text-2xl font-black text-white tracking-tight flex items-center font-display">
                     {user?.current_level}
                     <span className="ml-2 w-2 h-2 rounded-full bg-brand-primary animate-pulse" />
                   </p>
                 </div>

                 <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
                      <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Easy</p>
                      <p className="text-lg font-black text-brand-primary font-display">{user?.easy_score || 0}<span className="text-[10px] text-slate-600 ml-1 font-sans">avg</span></p>
                    </div>
                    <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
                      <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Medium</p>
                      <p className="text-lg font-black text-brand-secondary font-display">{user?.medium_score || 0}<span className="text-[10px] text-slate-600 ml-1 font-sans">avg</span></p>
                    </div>
                 </div>

                 {user?.email === 'admin@admin.com' && (
                   <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => navigate('/admin')}
                    className="w-full py-4 rounded-xl bg-gradient-to-br from-brand-secondary/20 to-brand-accent/20 border border-brand-secondary/30 text-[10px] font-black uppercase tracking-[0.3em] text-brand-secondary hover:bg-brand-secondary/30 transition-all flex items-center justify-center space-x-2 shadow-xl"
                   >
                     <span>Secure Admin Terminal</span>
                   </motion.button>
                 )}

                 <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => navigate('/leaderboard')}
                  className="w-full mt-4 py-4 rounded-xl relative overflow-hidden group bg-yellow-500/10 border border-yellow-500/20 hover:bg-yellow-500/20 transition-all flex items-center justify-center space-x-2"
                 >
                   <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/0 via-yellow-500/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                   <span className="text-[10px] font-black uppercase tracking-[0.2em] text-yellow-500 relative z-10">Leaderboard</span>
                 </motion.button>
               </div>
            </div>

            <div className="bg-white/5 rounded-[2rem] p-8 border border-white/5">
               <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-4 text-center">System Logs</p>
               <div className="space-y-4">
                 <div className="flex items-center space-x-3 opacity-40">
                   <div className="w-1.5 h-1.5 rounded-full bg-brand-primary" />
                   <p className="text-[10px] font-medium text-slate-400">AI Engine Ready</p>
                 </div>
                 <div className="flex items-center space-x-3 opacity-40">
                   <div className="w-1.5 h-1.5 rounded-full bg-brand-primary" />
                   <p className="text-[10px] font-medium text-slate-400">SQLite Synchronization: Stable</p>
                 </div>
               </div>
            </div>
          </motion.aside>

          {/* Domain Selection Grid */}
          <main className="lg:col-span-3">
             <div className="mb-10">
               <h2 className="text-4xl font-black text-white font-display mb-2">Initialize <span className="text-glow text-brand-primary">Simulation</span></h2>
               <p className="text-slate-500 text-sm tracking-wide">Select a technological domain to challenge the intelligence.</p>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               {DOMAINS.map((domain, idx) => (
                 <motion.div
                  key={domain}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + idx * 0.1 }}
                  whileHover={{ y: -8 }}
                  className="group relative"
                 >
                   <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/10 to-brand-secondary/10 rounded-[2.5rem] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                   <div className="glass relative z-10 p-10 rounded-[2.5rem] border border-white/5 group-hover:border-white/20 transition-all duration-300">
                      <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-10 group-hover:glow-primary transition-all">
                        <Code className="w-8 h-8 text-brand-primary" />
                      </div>
                      
                      <h3 className="text-3xl font-black text-white mb-4 tracking-tight font-display">{domain}</h3>
                      <p className="text-slate-400 text-sm leading-relaxed mb-10 opacity-70 group-hover:opacity-100 transition-opacity">
                        Deploy the AI core to generate unique behavioral challenges in the {domain} ecosystem.
                      </p>

                      <div className="flex items-center space-x-4">
                        <button
                          onClick={() => navigate(`/quiz/${domain}/Easy`)}
                          className="flex-1 py-4 px-6 rounded-xl bg-white/5 border border-white/10 text-[10px] font-black uppercase tracking-[0.25em] text-white hover:bg-brand-primary hover:text-surface-950 transition-all"
                        >
                          Easy
                        </button>
                        <button
                          disabled={user?.current_level === 'Easy'}
                          onClick={() => navigate(`/quiz/${domain}/Medium`)}
                          className="flex-1 py-4 px-6 rounded-xl bg-white/5 border border-white/10 text-[10px] font-black uppercase tracking-[0.25em] text-white hover:bg-brand-secondary hover:text-white transition-all disabled:opacity-20 disabled:hover:bg-transparent disabled:hover:text-white disabled:cursor-not-allowed"
                        >
                          Medium
                        </button>
                      </div>
                   </div>
                 </motion.div>
               ))}
             </div>
          </main>
        </div>
      </div>
    </div>
  );
}
