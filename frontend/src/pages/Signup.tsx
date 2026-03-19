import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';

export default function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/auth/register', { name, email, password });
      navigate('/login');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to register');
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center relative overflow-hidden bg-surface-950 font-sans">
      {/* Background Decor */}
      <div className="noise" />
      <div className="mesh-bg" />
      <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-brand-primary/10 rounded-full blur-[120px] animate-pulse-slow" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-brand-secondary/20 rounded-full blur-[100px] animate-pulse-slow delay-1000" />

      <motion.div 
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="w-full max-w-lg px-6 relative z-10"
      >
        <motion.div 
          className="glass rounded-[3rem] p-12 relative overflow-hidden"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {/* Subtle Glow Overlay */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/10 blur-3xl pointer-events-none" />

          <div className="flex flex-col items-center mb-12">
            <motion.img 
              whileHover={{ rotate: 10 }}
              src="/assets/logo.png" 
              alt="Logo" 
              className="w-16 h-16 mb-6 object-contain opacity-80" 
            />
            <h2 className="text-4xl font-black text-white mb-2 font-display">
              Join <span className="text-glow text-brand-primary">Stasis Artis</span>
            </h2>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-[0.3em] opacity-60">
              Step into the future of learning
            </p>
          </div>

          <form className="space-y-6" onSubmit={handleSignup}>
            {error && (
              <motion.div 
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest text-center"
              >
                {error}
              </motion.div>
            )}
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] ml-4">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-900/40 border border-white/5 rounded-2xl px-6 py-4 text-white placeholder:text-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-primary/50 transition-all text-sm font-medium"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] ml-4">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="john@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-900/40 border border-white/5 rounded-2xl px-6 py-4 text-white placeholder:text-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-primary/50 transition-all text-sm font-medium"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] ml-4">Access Secret</label>
              <input
                type="password"
                required
                placeholder="Choose a strong password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-900/40 border border-white/5 rounded-2xl px-6 py-4 text-white placeholder:text-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-primary/50 transition-all text-sm font-medium"
              />
            </div>

            <button
              type="submit"
              className="w-full py-5 mt-4 rounded-2xl font-black text-xs uppercase tracking-[0.3em] text-white bg-gradient-to-r from-brand-secondary to-brand-accent hover:glow-primary transition-all transform active:scale-[0.98] btn-glow shadow-xl"
            >
              Confirm Enrollment
            </button>
          </form>

          <div className="mt-10 flex justify-center border-t border-white/5 pt-8">
            <Link to="/login" className="text-slate-500 hover:text-white transition-colors text-[10px] font-black uppercase tracking-[0.2em]">
              Already a member? <span className="text-brand-primary">Sign In</span>
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
