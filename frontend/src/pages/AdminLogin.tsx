import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', { email, password });
      
      if (res.data.user.email !== 'admin@admin.com') {
        setError('Access denied. This portal is for administrators only.');
        return;
      }

      login(res.data.token, res.data.user);
      navigate('/admin');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to login');
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center relative overflow-hidden bg-surface-950 font-sans">
      {/* High-Security Theme Background */}
      <div className="noise" />
      <div className="mesh-bg" />
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-brand-secondary/20 rounded-full blur-[140px] animate-pulse-slow" />
      <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-brand-accent/10 rounded-full blur-[120px] animate-pulse-slow delay-700" />

      <motion.div 
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="w-full max-w-md px-6 relative z-10 flex flex-col items-center"
      >
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="mb-8 p-1 bg-gradient-to-tr from-brand-primary/40 to-brand-secondary/40 rounded-[2rem] shadow-2xl backdrop-blur-sm"
        >
          <img src="/assets/logo.png" alt="Stasis Artis" className="w-24 h-24 object-contain rounded-[1.8rem] bg-surface-900/80 p-2" />
        </motion.div>

        <h2 className="text-5xl font-black tracking-tight text-white mb-2 font-display">
          Stasis <span className="text-glow text-brand-primary">Artis</span>
        </h2>
        <p className="text-slate-500 text-[10px] font-black tracking-[0.5em] uppercase mb-12 opacity-60">
          Administrator Terminal
        </p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="w-full glass rounded-[2.5rem] p-10 relative overflow-hidden"
        >
          {/* Internal Glow overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-brand-secondary/5 to-transparent pointer-events-none" />

          <form className="space-y-8 relative z-10" onSubmit={handleLogin}>
            {error && (
              <motion.div 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-red-500/10 border border-red-500/30 text-red-500 px-4 py-3 rounded-2xl text-[9px] font-black text-center uppercase tracking-widest"
              >
                {error}
              </motion.div>
            )}
            
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] ml-4">Administrative ID</label>
              <input
                type="email"
                required
                placeholder="admin@stasis.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-900/40 border border-white/5 rounded-2xl px-6 py-4 text-white placeholder:text-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-secondary/50 transition-all font-medium"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] ml-4">Authorization Key</label>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-900/40 border border-white/5 rounded-2xl px-6 py-4 text-white placeholder:text-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-secondary/50 transition-all font-medium"
              />
            </div>

            <button
              type="submit"
              className="w-full py-5 rounded-2xl font-black text-xs uppercase tracking-[0.3em] text-white bg-gradient-to-r from-brand-secondary to-[#4f46e5] hover:shadow-[0_0_30px_rgba(112,0,255,0.4)] transition-all transform active:scale-[0.98] shadow-2xl"
            >
              Initialize Analytics
            </button>
          </form>

          <div className="mt-10 flex flex-col items-center relative z-10">
            <Link to="/login" className="text-slate-500 hover:text-white transition-colors text-[10px] font-black uppercase tracking-[0.2em]">
              Return to <span className="text-brand-accent">Standard Hub</span>
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
