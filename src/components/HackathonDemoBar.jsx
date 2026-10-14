import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useAppData } from '../context/AppDataContext';
import {
  Sparkles,
  UserCheck,
  Compass,
  CheckCircle,
  RotateCcw,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
  CalendarCheck,
  FileText,
  Star,
  Users
} from 'lucide-react';

export default function HackathonDemoBar() {
  const { currentUser, switchDemoRole, showToast } = useAuth();
  const { resetDemoData } = useAppData();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(true);

  const demoSteps = [
    {
      step: 1,
      title: 'Search Tirupati',
      desc: 'Discover Tirupati attractions, budget range, and available local guides',
      role: 'tourist',
      action: () => {
        switchDemoRole('tourist');
        navigate('/destinations?search=Tirupati');
        showToast('Step 1: Browsing Tirupati destination details', 'info');
      }
    },
    {
      step: 2,
      title: 'Compare Local Guides',
      desc: 'Filter guides by languages, ratings, experience, and price',
      role: 'tourist',
      action: () => {
        switchDemoRole('tourist');
        navigate('/guides?destination=dest-tirupati');
        showToast('Step 2: Comparing verified guides for Tirupati', 'info');
      }
    },
    {
      step: 3,
      title: 'View Venkatesh Rao Profile',
      desc: 'Explore bio, verified badge, services, and guest reviews',
      role: 'tourist',
      action: () => {
        switchDemoRole('tourist');
        navigate('/guides/guide-venkatesh');
        showToast('Step 3: Viewing detailed guide credentials', 'info');
      }
    },
    {
      step: 4,
      title: 'Tourist Bookings & Trips',
      desc: 'View active booking requests and cost breakdowns',
      role: 'tourist',
      action: () => {
        switchDemoRole('tourist');
        navigate('/dashboard/tourist');
        showToast('Step 4: Switched to Tourist Dashboard (Rahul)', 'info');
      }
    },
    {
      step: 5,
      title: 'Guide Accepts Bookings',
      desc: 'Switch to Guide account to review requests and accept/reject',
      role: 'guide',
      action: () => {
        switchDemoRole('guide');
        navigate('/dashboard/guide');
        showToast('Step 5: Switched to Guide Dashboard (Venkatesh Rao)', 'success');
      }
    },
    {
      step: 6,
      title: 'Guide Builds Itinerary',
      desc: 'Customize day-wise sightseeing, food, hotels and transport',
      role: 'guide',
      action: () => {
        switchDemoRole('guide');
        navigate('/dashboard/guide#itineraries');
        showToast('Step 6: Guide manages personalized itinerary', 'info');
      }
    },
    {
      step: 7,
      title: 'Trip Budget & Itinerary',
      desc: 'Tourist reviews breakdown: guide fee vs food/stay/transport',
      role: 'tourist',
      action: () => {
        switchDemoRole('tourist');
        navigate('/dashboard/tourist#trips');
        showToast('Step 7: Viewing itinerary & transparent budget planner', 'info');
      }
    },
    {
      step: 8,
      title: 'Guide Status & Admin Portal',
      desc: 'Mark trip completed or review pending guide verification requests',
      role: 'admin',
      action: () => {
        switchDemoRole('admin');
        navigate('/dashboard/admin');
        showToast('Step 8: Switched to Admin Dashboard', 'warning');
      }
    },
    {
      step: 9,
      title: 'Post-Trip Rating & Review',
      desc: 'Tourist rates completed trip and writes verified feedback',
      role: 'tourist',
      action: () => {
        switchDemoRole('tourist');
        navigate('/dashboard/tourist#completed');
        showToast('Step 9: Tourist rating and review submission', 'success');
      }
    }
  ];

  return (
    <div className="bg-slate-900 border-b border-slate-800 text-white text-xs sticky top-0 z-50 shadow-md">
      {/* Top Banner Bar */}
      <div className="max-w-7xl mx-auto px-4 py-2 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center space-x-2">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
          </span>
          <span className="font-semibold text-teal-400 uppercase tracking-wider text-[11px] flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Hackathon Demo Mode
          </span>
          <span className="hidden sm:inline text-slate-400">|</span>
          <span className="hidden sm:inline text-slate-300">
            Active: <strong className="text-white">{currentUser?.name || 'Guest'}</strong> (
            <span className="text-teal-300 uppercase font-mono font-medium">{currentUser?.role || 'Visitor'}</span>)
          </span>
        </div>

        {/* 1-Click Role Switcher */}
        <div className="flex items-center space-x-1.5 sm:space-x-2">
          <span className="text-slate-400 hidden md:inline">Switch Role:</span>
          <button
            onClick={() => switchDemoRole('tourist')}
            className={`px-2.5 py-1 rounded-md transition-all font-medium flex items-center gap-1 text-[11px] ${
              currentUser?.role === 'tourist'
                ? 'bg-sky-600 text-white ring-1 ring-sky-300'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Compass className="w-3 h-3 text-sky-400" /> Tourist
          </button>
          <button
            onClick={() => switchDemoRole('guide')}
            className={`px-2.5 py-1 rounded-md transition-all font-medium flex items-center gap-1 text-[11px] ${
              currentUser?.role === 'guide'
                ? 'bg-teal-600 text-white ring-1 ring-teal-300'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <UserCheck className="w-3 h-3 text-teal-300" /> Guide
          </button>
          <button
            onClick={() => switchDemoRole('admin')}
            className={`px-2.5 py-1 rounded-md transition-all font-medium flex items-center gap-1 text-[11px] ${
              currentUser?.role === 'admin'
                ? 'bg-amber-600 text-white ring-1 ring-amber-300'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <ShieldCheck className="w-3 h-3 text-amber-300" /> Admin
          </button>

          <button
            onClick={() => {
              if (window.confirm('Reset all demo bookings, reviews, and itineraries back to initial hackathon state?')) {
                resetDemoData();
                showToast('Demo data reset to initial seed state', 'info');
              }
            }}
            title="Reset demo data"
            className="p-1 rounded bg-slate-800 hover:bg-rose-900 text-slate-300 hover:text-white transition-colors ml-1"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors flex items-center gap-1"
          >
            <span>Demo Tour ({demoSteps.length} Steps)</span>
            {isOpen ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
          </button>
        </div>
      </div>

      {/* Expandable Step-by-Step Hackathon Walkthrough Flow */}
      {isOpen && (
        <div className="bg-slate-950/95 border-t border-slate-800/80 px-4 py-3">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] text-slate-400 font-medium tracking-wide uppercase flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-teal-400" />
                End-to-End Hackathon Demonstration Journey (Click any step to test):
              </span>
              <span className="text-[10px] text-amber-400 bg-amber-950/60 border border-amber-800/60 px-2 py-0.5 rounded">
                Simulated Payment & Verified Booking Flow
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-9 gap-2">
              {demoSteps.map((st) => (
                <button
                  key={st.step}
                  onClick={st.action}
                  className="text-left bg-slate-900 hover:bg-slate-800 p-2 rounded-lg border border-slate-800 hover:border-teal-500/50 transition-all group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-teal-400 text-[10px] bg-slate-800 px-1.5 py-0.5 rounded">
                        Step {st.step}
                      </span>
                      <span
                        className={`text-[9px] uppercase px-1 rounded ${
                          st.role === 'tourist'
                            ? 'text-sky-300 bg-sky-950'
                            : st.role === 'guide'
                            ? 'text-teal-300 bg-teal-950'
                            : 'text-amber-300 bg-amber-950'
                        }`}
                      >
                        {st.role}
                      </span>
                    </div>
                    <p className="font-semibold text-slate-100 text-[11px] line-clamp-1 group-hover:text-teal-300 transition-colors">
                      {st.title}
                    </p>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1 line-clamp-2 leading-tight">
                    {st.desc}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
