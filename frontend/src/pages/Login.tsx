import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', { email, password });
      login(res.data.token, res.data.user);
      navigate('/');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to login');
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center relative overflow-hidden bg-surface-950 font-sans">
      {/* Dynamic Background Elements */}
      <div className="noise" />
      <div className="mesh-bg" />
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-brand-secondary/20 rounded-full blur-[120px] animate-pulse-slow" />
      <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-brand-primary/10 rounded-full blur-[100px] animate-pulse-slow delay-1000" />

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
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
        <p className="text-slate-400 text-sm font-medium tracking-[0.2em] uppercase mb-10 opacity-70">
          The Pinnacle of AI Learning
        </p>

        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="w-full glass rounded-[2.5rem] p-10 relative"
        >
          {/* Internal Glow */}
          <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />

          <form className="space-y-8 relative z-10" onSubmit={handleLogin}>
            {error && (
              <motion.div 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-2xl text-xs font-bold text-center uppercase tracking-wider"
              >
                {error}
              </motion.div>
            )}
            
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] ml-4">
                Identity Credentials
              </label>
              <input
                type="email"
                required
                placeholder="email@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-900/40 border border-white/5 rounded-2xl px-6 py-4 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-brand-primary/50 transition-all font-medium"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] ml-4">
                Access Key
              </label>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-900/40 border border-white/5 rounded-2xl px-6 py-4 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-brand-primary/50 transition-all font-medium"
              />
            </div>

            <button
              type="submit"
              className="w-full py-5 rounded-2xl font-black text-xs uppercase tracking-[0.3em] text-white bg-gradient-to-r from-brand-accent to-brand-secondary hover:glow-primary transition-all transform active:scale-[0.98] btn-glow"
            >
              Initialize Session
            </button>
          </form>

          <div className="mt-10 flex flex-col items-center space-y-6 relative z-10">
            <Link to="/signup" className="text-slate-400 hover:text-brand-primary transition-colors text-xs font-bold uppercase tracking-wider">
              Enlist as new user
            </Link>
            <div className="w-12 h-[1px] bg-white/10" />
            <Link to="/admin-login" className="text-[10px] text-slate-600 hover:text-slate-400 transition-colors uppercase tracking-[0.4em] font-black">
              Admin Portal
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
