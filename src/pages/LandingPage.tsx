import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Bot,
  Compass,
  HeartHandshake,
  Layers,
  MapPin,
  PackageCheck,
  Play,
  Route,
  ShieldAlert,
  ShieldCheck,
  Truck,
  Users,
} from 'lucide-react';
import { useSwarm } from '../context/SwarmContext';

const AGENTS_INTRO = [
  {
    name: 'Disaster Intelligence Agent',
    role: 'Situational & Weather Analysis',
    desc: 'Monitors emergency intake, Open-Meteo weather feeds, flood risk escalation, and urgent community survival needs.',
    icon: ShieldAlert,
    color: 'text-red-400 bg-red-500/10 border-red-500/30',
  },
  {
    name: 'Supply Intelligence Agent',
    role: 'Regional Inventory & Shortage Guard',
    desc: 'Audits 3 regional relief depots, flags stock deficits, and enforces strict non-negative inventory reservations.',
    icon: PackageCheck,
    color: 'text-sky-400 bg-sky-500/10 border-sky-500/30',
  },
  {
    name: 'Geospatial Route Agent',
    role: 'Blockage-Aware Path Solver',
    desc: 'Runs shortest-path network optimisation around reported flooded bridges while distinguishing simulated vs verified routes.',
    icon: Route,
    color: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30',
  },
  {
    name: 'Fleet Management Agent',
    role: 'Conflict-Free Vehicle Dispatch',
    desc: 'Matches cargo limits to trucks and 4x4 flood vans while preventing conflicting vehicle assignments.',
    icon: Truck,
    color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
  },
  {
    name: 'Humanitarian Allocation Agent',
    role: 'People First Priority Engine',
    desc: 'Scores communities transparently on population, medical urgency, vulnerability, shortages, and isolation hours.',
    icon: HeartHandshake,
    color: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
  },
  {
    name: 'Master Orchestrator Agent',
    role: 'Swarm Coordinator & Approval Gate',
    desc: 'Resolves cross-agent conflicts across a 12-step autonomous pipeline and pauses for human operator authorization.',
    icon: Bot,
    color: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/30',
  },
];

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const { state, runSimulation } = useSwarm();

  const totalStock = state.warehouses.reduce(
    (acc, w) => acc + w.inventory.water + w.inventory.food + w.inventory.firstAid,
    0
  );

  const handleStartResponse = async () => {
    navigate('/dashboard');
    await runSimulation();
  };

  return (
    <div className="space-y-12 pb-12 animate-fade-in">
      {/* HERO SECTION */}
      <section className="relative rounded-3xl overflow-hidden border border-slate-800 shadow-2xl">
        <div className="absolute inset-0">
          <img
            src="/images/hero-flood-relief.jpg"
            alt="Aerial view of flood relief coordination in Andhra Pradesh"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#070D19]/95 via-[#070D19]/85 to-[#070D19]/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070D19] via-transparent to-transparent" />
        </div>

        <div className="relative z-10 px-6 py-12 sm:px-12 sm:py-16 lg:py-20 max-w-4xl space-y-6">
          <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/15 border border-sky-400/30 text-sky-300 text-xs font-semibold tracking-wide">
            <ShieldCheck className="w-4 h-4 text-sky-400" />
            <span>PROMPTWARS × NIAT ANNAMACHARYA HACKATHON</span>
            <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-mono-tech text-[10px]">
              RAJAMPET SIMULATED DEMO
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.08]">
            WHEN DISASTER STRIKES,{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-cyan-300 to-emerald-400">
              EVERY SECOND COUNTS.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
            An intelligent multi-agent emergency response and logistics platform connecting
            essential resources to the communities that need them.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={handleStartResponse}
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-semibold shadow-xl shadow-sky-500/25 flex items-center gap-2.5 transition transform hover:-translate-y-0.5 cursor-pointer"
            >
              <Play className="w-5 h-5 fill-current" />
              Start Emergency Response
            </button>

            <button
              onClick={() => navigate('/agents')}
              className="px-6 py-3.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-100 font-semibold border border-slate-700 flex items-center gap-2 transition cursor-pointer"
            >
              <Bot className="w-5 h-5 text-sky-400" />
              Explore AI Agents
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => navigate('/map')}
              className="px-5 py-3.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 font-semibold border border-emerald-500/30 flex items-center gap-2 transition cursor-pointer"
            >
              <MapPin className="w-4 h-4" />
              Live Operations Map
            </button>
          </div>
        </div>
      </section>

      {/* PLATFORM STATISTICS */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-[#0B1324] border border-slate-800/90 space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Affected Population</span>
            <Users className="w-4 h-4 text-red-400" />
          </div>
          <div className="font-display text-2xl sm:text-3xl font-bold text-white">
            {state.emergencies.reduce((a, b) => a + b.affectedPopulation, 0).toLocaleString()}
          </div>
          <div className="text-[11px] text-amber-400 font-mono-tech">SIMULATED DATA • 5 CLUSTERS</div>
        </div>

        <div className="p-5 rounded-2xl bg-[#0B1324] border border-slate-800/90 space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Collaborative AI Agents</span>
            <Bot className="w-4 h-4 text-sky-400" />
          </div>
          <div className="font-display text-2xl sm:text-3xl font-bold text-white">6 Agents</div>
          <div className="text-[11px] text-sky-400">12-Step Autonomous Swarm</div>
        </div>

        <div className="p-5 rounded-2xl bg-[#0B1324] border border-slate-800/90 space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Regional Relief Stock</span>
            <PackageCheck className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="font-display text-2xl sm:text-3xl font-bold text-white">
            {totalStock.toLocaleString()} Units
          </div>
          <div className="text-[11px] text-slate-400">Across {state.warehouses.length} Depots</div>
        </div>

        <div className="p-5 rounded-2xl bg-[#0B1324] border border-slate-800/90 space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Active Relief Fleet</span>
            <Truck className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="font-display text-2xl sm:text-3xl font-bold text-white">
            {state.vehicles.length} Vehicles
          </div>
          <div className="text-[11px] text-emerald-400">Zero Conflict Guarantee</div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="grid lg:grid-cols-12 gap-6 items-center bg-[#0B1324] border border-slate-800/80 rounded-3xl p-6 sm:p-8">
        <div className="lg:col-span-6 space-y-5">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-sky-400 uppercase tracking-wider">
            <Layers className="w-4 h-4" />
            How JEEVANSETU AI Works
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
            From Disaster Signal to Safe Last-Mile Delivery
          </h2>
          <div className="space-y-4">
            {[
              {
                step: '01',
                title: 'Real-Time Situational & Weather Intake',
                text: 'Disaster Intelligence evaluates emergency reports, affected communities, and Open-Meteo rainfall data.',
              },
              {
                step: '02',
                title: 'People First Priority Scoring',
                text: 'Transparent weighted engine ranks communities by population, medical urgency, isolation hours, and vulnerability.',
              },
              {
                step: '03',
                title: 'Stock Verification & Conflict-Free Fleet',
                text: 'Supply & Fleet agents verify depot stock without negative inventory and assign trucks without double-booking.',
              },
              {
                step: '04',
                title: 'Blockage-Aware Routing & Human Approval',
                text: 'Geospatial routing avoids reported flooded causeways and awaits human operator approval before dispatch.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="flex gap-4 p-3.5 rounded-xl bg-slate-900/60 border border-slate-800"
              >
                <div className="font-mono-tech text-sm font-bold text-sky-400 pt-0.5">{item.step}</div>
                <div>
                  <div className="font-semibold text-white text-sm">{item.title}</div>
                  <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 grid sm:grid-cols-2 gap-4">
          <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-900">
            <img
              src="/images/command-centre.jpg"
              alt="Humanitarian Emergency Command Centre"
              className="w-full h-48 object-cover"
            />
            <div className="p-3.5">
              <div className="text-xs font-semibold text-white">Unified Command Centre</div>
              <div className="text-[11px] text-slate-400 mt-0.5">
                Live telemetry, explainable priorities & human sign-off
              </div>
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-900">
            <img
              src="/images/relief-trucks.jpg"
              alt="Relief convoy transporting emergency supplies"
              className="w-full h-48 object-cover"
            />
            <div className="p-3.5">
              <div className="text-xs font-semibold text-white">Optimised Relief Fleet</div>
              <div className="text-[11px] text-slate-400 mt-0.5">
                Detour-aware routing across regional corridors
              </div>
            </div>
          </div>
          <div className="sm:col-span-2 rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 flex flex-col sm:flex-row">
            <img
              src="/images/supply-warehouse.jpg"
              alt="Regional relief supply warehouse"
              className="w-full sm:w-48 h-40 sm:h-auto object-cover"
            />
            <div className="p-4 flex flex-col justify-center">
              <div className="text-xs font-semibold text-sky-400 uppercase tracking-wide">
                Zero Over-Allocation Guarantee
              </div>
              <div className="text-sm font-semibold text-white mt-1">
                Verified Warehouse Stock & Supplier Coordination
              </div>
              <p className="text-xs text-slate-400 mt-1">
                Every allocated water unit, food packet, and first-aid kit is strictly validated
                against operational regional depots in Kadapa, Tirupati, and Rayachoti.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SIX COLLABORATIVE AI AGENTS */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <div className="text-xs font-semibold text-sky-400 uppercase tracking-wider">
              Multi-Agent Architecture
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
              Six Specialised Collaborative AI Agents
            </h2>
          </div>
          <button
            onClick={() => navigate('/agents')}
            className="text-xs font-semibold text-sky-400 hover:text-sky-300 flex items-center gap-1.5 cursor-pointer"
          >
            Inspect Live Agent Swarm <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {AGENTS_INTRO.map((agent, index) => {
            const Icon = agent.icon;
            return (
              <div
                key={agent.name}
                className="p-5 rounded-2xl bg-[#0B1324] border border-slate-800/90 hover:border-sky-500/40 transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${agent.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono-tech text-[11px] text-slate-500">
                      AGENT 0{index + 1}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-base text-white">{agent.name}</h3>
                  <div className="text-xs text-sky-400 font-medium mt-0.5">{agent.role}</div>
                  <p className="text-xs text-slate-400 mt-2.5 leading-relaxed">{agent.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* HUMANITARIAN MISSION */}
      <section className="relative rounded-3xl overflow-hidden border border-slate-800 bg-[#0B1324] grid lg:grid-cols-12">
        <div className="lg:col-span-5 min-h-[260px]">
          <img
            src="/images/volunteers-distribution.jpg"
            alt="Volunteers distributing clean drinking water and food packets"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-400 uppercase tracking-wider">
            <Compass className="w-4 h-4" />
            Humanitarian Mission
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
            “CONNECT HELP. OPTIMISE RELIEF. SAVE TIME. SUPPORT LIVES.”
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Built for emergency coordinators and relief teams, JEEVANSETU AI puts vulnerable people
            first—explaining every priority decision clearly, avoiding blocked flood corridors, and
            requiring human approval before real-world dispatch.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={() => navigate('/dashboard')}
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold flex items-center gap-2 transition cursor-pointer"
            >
              Open Command Centre <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => navigate('/analytics')}
              className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 text-sm font-semibold border border-slate-700 flex items-center gap-2 transition cursor-pointer"
            >
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              Try What-If Disaster Simulator
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
