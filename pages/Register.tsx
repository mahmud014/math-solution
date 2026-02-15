
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authService } from '../services/authService';

const Register: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      authService.register(name, email);
      authService.login(email);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Registration failed');
    }
  };

  return (
    <div className="min-h-screen flex bg-white pt-20">
      {/* Left Side: Onboarding Content */}
      <div className="hidden lg:flex w-1/2 bg-blue-600 relative items-center justify-center p-12 overflow-hidden">
        <div className="absolute inset-0 bg-slate-900 opacity-20"></div>
        {/* Abstract Shapes */}
        <div className="absolute top-0 right-0 w-full h-full opacity-20 pointer-events-none">
          <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
             <path d="M0 0 L100 0 L100 100 Z" fill="white" fillOpacity="0.05" />
             <path d="M0 100 L100 100 L0 0 Z" fill="white" fillOpacity="0.05" />
          </svg>
        </div>
        
        <div className="relative z-10 max-w-lg text-white">
          <div className="mb-12">
            <div className="inline-block px-4 py-1.5 bg-white/20 border border-white/30 rounded-full text-xs font-black uppercase tracking-widest mb-6">
              Registration Open
            </div>
            <h2 className="text-6xl font-black leading-tight mb-8 tracking-tighter">
              Start Your <span className="text-blue-200 italic underline">Free</span> Journey
            </h2>
            <p className="text-xl font-medium text-blue-50 opacity-90 leading-relaxed">
              Unlock the full potential of AI-assisted mathematics. Track your progress, save solutions, and join a community of learners.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-center space-x-6 p-6 bg-white/10 rounded-3xl border border-white/20">
              <div className="w-12 h-12 bg-white text-blue-600 rounded-2xl flex items-center justify-center text-xl shadow-lg">🚀</div>
              <div>
                <p className="font-black text-lg">Instant Solutions</p>
                <p className="text-blue-100 text-sm opacity-80 italic">Zero waiting time for your math problems.</p>
              </div>
            </div>
            <div className="flex items-center space-x-6 p-6 bg-white/10 rounded-3xl border border-white/20">
              <div className="w-12 h-12 bg-white text-blue-600 rounded-2xl flex items-center justify-center text-xl shadow-lg">💾</div>
              <div>
                <p className="font-black text-lg">Knowledge Bank</p>
                <p className="text-blue-100 text-sm opacity-80 italic">Save and organize all your solved queries.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side: Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 md:p-12 lg:p-24 bg-slate-50">
        <div className="max-w-md w-full">
          <div className="mb-12">
            <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-4">Join Now</h1>
            <p className="text-slate-500 font-medium italic">Create your free account to begin scanning math problems.</p>
          </div>

          <form onSubmit={handleRegister} className="space-y-6">
            <div className="space-y-4">
              <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Full Name</label>
              <input 
                type="text" 
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-2xl px-6 py-5 text-slate-900 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-600 outline-none transition-all font-medium placeholder:text-slate-300 shadow-sm"
                placeholder="Ex: Rahim Ahmed"
              />
            </div>

            <div className="space-y-4">
              <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Email Address</label>
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-2xl px-6 py-5 text-slate-900 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-600 outline-none transition-all font-medium placeholder:text-slate-300 shadow-sm"
                placeholder="name@example.com"
              />
            </div>

            {error && (
              <div className="p-4 bg-rose-50 border border-rose-100 rounded-xl text-rose-600 text-sm font-bold flex items-center">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                {error}
              </div>
            )}

            <button 
              type="submit" 
              className="w-full py-5 bg-slate-900 hover:bg-slate-800 text-white font-black rounded-2xl transition-all shadow-xl active:scale-[0.98] text-lg mt-4"
            >
              Create Account
            </button>
          </form>

          <div className="mt-12 pt-8 border-t border-slate-200">
            <p className="text-center text-slate-500 font-medium">
              Already a member? <Link to="/login" className="text-blue-600 font-black hover:underline ml-2">Sign In</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
