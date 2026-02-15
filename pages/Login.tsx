
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authService } from '../services/authService';
import { useLanguage } from '../context/LanguageContext';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { t } = useLanguage();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      authService.login(email);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Login failed');
    }
  };

  return (
    <div className="min-h-screen flex bg-white pt-20">
      {/* Left Side: Content/Illustration */}
      <div className="hidden lg:flex w-1/2 bg-slate-900 relative items-center justify-center p-12 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-transparent"></div>
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 border-4 border-white/20 rounded-full animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 border-4 border-white/20 rounded-full"></div>
        </div>
        
        <div className="relative z-10 max-w-lg text-center">
          <div className="w-24 h-24 bg-blue-600 rounded-[2rem] flex items-center justify-center mx-auto mb-10 shadow-2xl shadow-blue-500/40">
            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 4v16m8-8H4"/></svg>
          </div>
          <h2 className="text-5xl font-black text-white leading-tight mb-6 tracking-tighter">
            Elevate Your <span className="text-blue-500">Learning</span> Journey
          </h2>
          <p className="text-xl text-slate-400 font-medium leading-relaxed">
            Join thousands of students who are solving complex math problems with the power of artificial intelligence.
          </p>
          
          <div className="mt-16 grid grid-cols-2 gap-8">
            <div className="text-left bg-white/5 p-6 rounded-3xl border border-white/10 backdrop-blur-sm">
              <p className="text-3xl font-black text-white">500k+</p>
              <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mt-1">Problems Solved</p>
            </div>
            <div className="text-left bg-white/5 p-6 rounded-3xl border border-white/10 backdrop-blur-sm">
              <p className="text-3xl font-black text-white">24/7</p>
              <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mt-1">Active AI Engine</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side: Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 md:p-12 lg:p-24 bg-slate-50">
        <div className="max-w-md w-full">
          <div className="mb-12">
            <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-4">Welcome Back</h1>
            <p className="text-slate-500 font-medium italic">Enter your credentials to access your academic dashboard.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-8">
            <div className="space-y-4">
              <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Email Address</label>
              <div className="relative group">
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-2xl px-6 py-5 text-slate-900 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-600 outline-none transition-all font-medium placeholder:text-slate-300 shadow-sm"
                  placeholder="name@email.com"
                />
                <div className="absolute inset-y-0 right-0 pr-6 flex items-center pointer-events-none text-slate-300 group-focus-within:text-blue-600 transition-colors">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.206"/></svg>
                </div>
              </div>
            </div>

            {error && (
              <div className="p-4 bg-rose-50 border border-rose-100 rounded-xl text-rose-600 text-sm font-bold flex items-center">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                {error}
              </div>
            )}

            <button 
              type="submit" 
              className="w-full py-5 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-2xl transition-all shadow-xl shadow-blue-600/20 active:scale-[0.98] text-lg"
            >
              Sign In to Portal
            </button>
          </form>

          <div className="mt-12 pt-8 border-t border-slate-200">
            <p className="text-center text-slate-500 font-medium">
              New to Math Solution BD? <Link to="/register" className="text-blue-600 font-black hover:underline ml-2">Create Account</Link>
            </p>
          </div>

          <div className="mt-10 p-6 bg-blue-50 border border-blue-100 rounded-3xl">
            <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-3">Quick Access Demo</p>
            <div className="flex items-center justify-between">
              <code className="text-xs text-blue-800 font-bold">admin@ia.com</code>
              <button 
                onClick={() => setEmail('admin@ia.com')}
                className="text-[10px] font-black text-blue-600 underline"
              >
                Autofill
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
