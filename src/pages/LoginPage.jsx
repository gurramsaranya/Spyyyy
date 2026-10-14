import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { DEMO_USERS } from '../data/sampleData';
import {
  Compass,
  LogIn,
  UserCheck,
  ShieldCheck,
  Sparkles,
  Lock,
  Mail,
  ArrowRight
} from 'lucide-react';

export default function LoginPage() {
  const { login, switchDemoRole } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('tourist');

  const handleSubmit = (e) => {
    e.preventDefault();
    const res = login(email, password, role);
    if (res.success) {
      if (res.user.role === 'admin') navigate('/dashboard/admin');
      else if (res.user.role === 'guide') navigate('/dashboard/guide');
      else navigate('/dashboard/tourist');
    }
  };

  const handleQuickDemoLogin = (roleKey) => {
    switchDemoRole(roleKey);
    if (roleKey === 'admin') navigate('/dashboard/admin');
    else if (roleKey === 'guide') navigate('/dashboard/guide');
    else navigate('/dashboard/tourist');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-3xl border border-slate-200/80 shadow-xl animate-fade-in">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-sky-600 to-teal-500 mx-auto flex items-center justify-center text-white shadow-md">
            <Compass className="w-7 h-7" />
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900">
            Sign In to Tourist Guide
          </h2>
          <p className="text-xs text-slate-500">
            Access your personalized travel itineraries and bookings
          </p>
        </div>

        {/* 1-Click Hackathon Evaluation Logins */}
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 space-y-2.5">
          <div className="flex items-center space-x-1.5 text-xs font-bold text-slate-700 uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>1-Click Hackathon Evaluator Logins:</span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => handleQuickDemoLogin('tourist')}
              className="p-2 text-center bg-sky-50 hover:bg-sky-100 border border-sky-200 rounded-xl transition-all"
            >
              <Compass className="w-4 h-4 text-sky-600 mx-auto mb-1" />
              <span className="font-semibold text-sky-900 text-[11px] block">Tourist</span>
              <span className="text-[9px] text-sky-600">Rahul</span>
            </button>

            <button
              type="button"
              onClick={() => handleQuickDemoLogin('guide')}
              className="p-2 text-center bg-teal-50 hover:bg-teal-100 border border-teal-200 rounded-xl transition-all"
            >
              <UserCheck className="w-4 h-4 text-teal-600 mx-auto mb-1" />
              <span className="font-semibold text-teal-900 text-[11px] block">Local Guide</span>
              <span className="text-[9px] text-teal-600">Venkatesh</span>
            </button>

            <button
              type="button"
              onClick={() => handleQuickDemoLogin('admin')}
              className="p-2 text-center bg-amber-50 hover:bg-amber-100 border border-amber-200 rounded-xl transition-all"
            >
              <ShieldCheck className="w-4 h-4 text-amber-600 mx-auto mb-1" />
              <span className="font-semibold text-amber-900 text-[11px] block">Admin</span>
              <span className="text-[9px] text-amber-600">Full Access</span>
            </button>
          </div>
        </div>

        {/* Standard Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="font-semibold text-slate-700 block mb-1">Select Role</label>
            <div className="grid grid-cols-3 gap-2">
              {['tourist', 'guide', 'admin'].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  className={`py-2 rounded-xl border capitalize font-semibold transition-all ${
                    role === r
                      ? 'border-sky-600 bg-sky-50 text-sky-900'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
              />
            </div>
          </div>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-sky-600 hover:bg-sky-700 text-white font-semibold rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5"
          >
            <LogIn className="w-4 h-4" />
            <span>Sign In</span>
          </button>
        </form>

        <div className="text-center text-xs text-slate-500 pt-2 border-t border-slate-100">
          Don't have an account yet?{' '}
          <Link to="/register" className="text-sky-600 font-semibold hover:underline">
            Register here
          </Link>
        </div>
      </div>
    </div>
  );
}
