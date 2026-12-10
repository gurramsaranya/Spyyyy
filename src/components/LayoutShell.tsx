import React, { useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  Activity,
  AlertTriangle,
  BarChart3,
  Bot,
  CloudRain,
  Home,
  LayoutDashboard,
  Map as MapIcon,
  Menu,
  MessageSquareText,
  Package,
  Play,
  RotateCcw,
  ShieldCheck,
  Truck,
  ClipboardCheck,
  X,
} from 'lucide-react';
import { useSwarm } from '../context/SwarmContext';

const NAV_ITEMS = [
  { to: '/', label: 'Mission Home', icon: Home, end: true },
  { to: '/dashboard', label: 'Command Centre', icon: LayoutDashboard },
  { to: '/emergencies', label: 'Emergency Intel', icon: AlertTriangle },
  { to: '/map', label: 'Live Operations Map', icon: MapIcon },
  { to: '/supplies', label: 'Supply Chain', icon: Package },
  { to: '/fleet', label: 'Fleet Management', icon: Truck },
  { to: '/agents', label: 'AI Agent Network', icon: Bot },
  { to: '/deliveries', label: 'Delivery Orders', icon: ClipboardCheck },
  { to: '/assistant', label: 'AI Assistant', icon: MessageSquareText },
  { to: '/analytics', label: 'Analytics & What-If', icon: BarChart3 },
];

export const LayoutShell: React.FC = () => {
  const { state, isSimulating, runSimulation, resetSimulation } = useSwarm();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const unackedAlerts = state.alerts.filter((a) => !a.acknowledged).length;
  const isLanding = location.pathname === '/';

  const handleQuickRun = async () => {
    if (isLanding) navigate('/dashboard');
    await runSimulation();
  };

  return (
    <div className="min-h-screen bg-[#070D19] text-slate-100 flex flex-col lg:flex-row">
      {/* Mobile Header */}
      <header className="lg:hidden sticky top-0 z-40 bg-[#0B1324]/95 backdrop-blur border-b border-slate-800 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-sky-500 to-blue-700 flex items-center justify-center shadow-lg shadow-sky-500/20">
            <ShieldCheck className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="font-display font-bold text-sm tracking-wide text-white">JEEVANSETU AI</div>
            <div className="text-[10px] text-amber-400 font-mono-tech">SIMULATED DEMO • RAJAMPET</div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleQuickRun}
            disabled={isSimulating}
            className="px-2.5 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold flex items-center gap-1 disabled:opacity-50"
          >
            <Play className="w-3.5 h-3.5" />
            Run
          </button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 rounded-lg bg-slate-800/80 text-slate-200 hover:bg-slate-700"
            aria-label="Toggle Navigation"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex">
          <aside className="w-72 bg-[#0B1324] border-r border-slate-800 h-full p-4 flex flex-col overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-sky-500 to-blue-700 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="font-display font-bold text-base text-white">JEEVANSETU AI</div>
                  <div className="text-[10px] text-sky-400">Emergency Swarm</div>
                </div>
              </div>
              <button
                onClick={() => setMobileOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="space-y-1 flex-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                        isActive
                          ? 'bg-sky-500/15 text-sky-400 border border-sky-500/30 shadow-sm'
                          : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                      }`
                    }
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </nav>
          </aside>
          <div className="flex-1" onClick={() => setMobileOpen(false)} />
        </div>
      )}

      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 bg-[#0B1324] border-r border-slate-800/80 z-30">
        <div className="p-5 border-b border-slate-800/80">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 via-blue-600 to-indigo-700 flex items-center justify-center shadow-lg shadow-sky-500/25">
              <ShieldCheck className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="font-display font-bold text-base tracking-wide text-white leading-tight">
                JEEVANSETU AI
              </div>
              <div className="text-[11px] text-sky-400 font-medium">
                Logistics Swarm v1.0
              </div>
            </div>
          </div>
          <div className="mt-3 px-2.5 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-[10px] font-mono-tech text-amber-300 flex items-center justify-between">
            <span>SIMULATED SCENARIO</span>
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-sky-500/15 text-sky-400 border border-sky-500/30 shadow-sm'
                      : 'text-slate-300 hover:bg-slate-800/70 hover:text-white border border-transparent'
                  }`
                }
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </div>
                {item.to === '/dashboard' && unackedAlerts > 0 && (
                  <span className="px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-red-500/20 text-red-400 border border-red-500/30">
                    {unackedAlerts}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-800/80 space-y-2.5 bg-[#080F1D]">
          <div className="text-[11px] text-slate-400 flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <CloudRain className="w-3.5 h-3.5 text-sky-400" />
              Flood Risk
            </span>
            <span className="font-semibold text-red-400">{state.weather.floodRisk}</span>
          </div>
          <div className="text-[11px] text-slate-400 flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-emerald-400" />
              Approval Gate
            </span>
            <span
              className={`font-semibold ${
                state.approvalStatus === 'Approved'
                  ? 'text-emerald-400'
                  : state.approvalStatus === 'Pending'
                  ? 'text-amber-400'
                  : 'text-slate-300'
              }`}
            >
              {state.approvalStatus}
            </span>
          </div>
          <button
            onClick={resetSimulation}
            className="w-full py-2 px-3 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-200 text-xs font-medium flex items-center justify-center gap-2 border border-slate-700/80 transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Simulation
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        {/* Desktop Top Telemetry Bar */}
        <div className="hidden lg:flex items-center justify-between px-6 py-3 bg-[#0B1324]/90 backdrop-blur border-b border-slate-800/80 sticky top-0 z-20">
          <div className="flex items-center gap-4 text-xs">
            <span className="px-2.5 py-1 rounded-full bg-red-500/15 text-red-400 border border-red-500/30 font-semibold flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
              ACTIVE FLOOD: RAJAMPET, AP (SIMULATED DATA)
            </span>
            <span className="text-slate-400 font-mono-tech">
              Weather: {state.weather.temperatureC}°C • {state.weather.precipitationMm}mm rain •{' '}
              <span className="text-sky-400">{state.weather.source}</span>
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              onClick={handleQuickRun}
              disabled={isSimulating}
              className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white text-xs font-semibold shadow-lg shadow-sky-500/20 flex items-center gap-1.5 transition disabled:opacity-60"
            >
              <Play className="w-3.5 h-3.5" />
              {isSimulating ? 'Swarm Executing...' : 'Run Emergency Simulation'}
            </button>
          </div>
        </div>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1600px] w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
