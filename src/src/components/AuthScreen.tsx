import React, { useState } from 'react';
import { Lock, Mail, User, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';
import { ChildProfile } from '../types';

interface AuthScreenProps {
  onLoginSuccess: (childId: string) => void;
  demoChildren: ChildProfile[];
}

// STRICT RULE: The Sign-In / Login / Sign-Up screen ONLY must be in English (email/password fields, buttons, error messages)
export const AuthScreen: React.FC<AuthScreenProps> = ({ onLoginSuccess, demoChildren }) => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('parent@ookkamozhi.org');
  const [password, setPassword] = useState('password123');
  const [childName, setChildName] = useState('Kavin');
  const [childAge, setChildAge] = useState(5);
  const [error, setError] = useState('');

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }
    setError('');
    // Default to first demo child
    onLoginSuccess('child_1');
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col justify-center items-center p-4">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-teal-900/40 via-slate-900 to-black pointer-events-none" />

      <div className="relative z-10 w-full max-w-md bg-slate-800/90 border border-slate-700/80 rounded-2xl p-6 sm:p-8 shadow-2xl backdrop-blur-md">
        {/* App Logo & English Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-teal-500/20 text-teal-400 border border-teal-500/30 mb-3 shadow-inner">
            <Sparkles className="w-9 h-9" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white mb-1">
            Ookkamozhi (ஊக்கமொழி)
          </h1>
          <p className="text-slate-400 text-sm">
            AI-Powered Accessible Tamil Speech Learning
          </p>
        </div>

        {/* Form Switcher */}
        <div className="flex bg-slate-900/80 p-1 rounded-xl mb-6 border border-slate-700/50">
          <button
            type="button"
            onClick={() => setIsSignUp(false)}
            className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${
              !isSignUp ? 'bg-teal-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => setIsSignUp(true)}
            className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${
              isSignUp ? 'bg-teal-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            Create Account
          </button>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 text-red-300 text-sm rounded-lg text-center font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleAuthSubmit} className="space-y-4">
          {isSignUp && (
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                Child's Name
              </label>
              <div className="relative">
                <User className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  value={childName}
                  onChange={(e) => setChildName(e.target.value)}
                  placeholder="e.g. Kavin"
                  className="w-full bg-slate-900/90 border border-slate-700 rounded-xl py-2.5 pl-10 pr-4 text-white placeholder-slate-500 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
                  required
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
              Parent or Clinician Email
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="parent@example.com"
                className="w-full bg-slate-900/90 border border-slate-700 rounded-xl py-2.5 pl-10 pr-4 text-white placeholder-slate-500 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-900/90 border border-slate-700 rounded-xl py-2.5 pl-10 pr-4 text-white placeholder-slate-500 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full mt-2 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 text-slate-950 font-bold py-3 px-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 group cursor-pointer"
          >
            <span>{isSignUp ? 'Start Learning Session' : 'Sign In to Session'}</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        {/* Demo Profiles Direct Login Switcher */}
        <div className="mt-8 pt-6 border-t border-slate-700/60">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider text-center mb-3">
            Quick Start Demo Profiles
          </p>
          <div className="grid grid-cols-3 gap-2">
            {demoChildren.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => onLoginSuccess(c.id)}
                className="p-2.5 bg-slate-900/80 hover:bg-slate-700/80 border border-slate-700 hover:border-teal-500/50 rounded-xl text-center transition-all group cursor-pointer"
              >
                <div className="text-2xl mb-1 group-hover:scale-110 transition-transform">{c.avatar}</div>
                <div className="text-xs font-bold text-white truncate">{c.name}</div>
                <div className="text-[10px] text-teal-400 mt-0.5">{(c.masteredWordIds || []).length} Mastered</div>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-400">
          <ShieldCheck className="w-4 h-4 text-teal-400" />
          <span>Accessibility Enabled • High-Contrast • Speech Guided</span>
        </div>
      </div>
    </div>
  );
};
