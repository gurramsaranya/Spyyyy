import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Activity,
  AlertOctagon,
  AlertTriangle,
  Bot,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  MapPin,
  Package,
  Play,
  RotateCcw,
  ShieldCheck,
  ThumbsDown,
  ThumbsUp,
  Truck,
  Users,
} from 'lucide-react';
import { useSwarm } from '../context/SwarmContext';
import { rankCommunitiesByHumanitarianPriority } from '../engine/priorityEngine';

export const DashboardPage: React.FC = () => {
  const {
    state,
    isSimulating,
    activeStepIndex,
    runSimulation,
    resetSimulation,
    approveResponsePlan,
    rejectResponsePlan,
    acknowledgeAlert,
  } = useSwarm();
  const navigate = useNavigate();

  const activeEmergencies = state.emergencies.filter(
    (e) => e.status === 'Active' || e.status === 'Responding'
  ).length;
  const affectedPop = state.emergencies.reduce((acc, e) => acc + e.affectedPopulation, 0);
  const availWater = state.warehouses
    .filter((w) => w.operational)
    .reduce((a, w) => a + w.inventory.water, 0);
  const availFood = state.warehouses
    .filter((w) => w.operational)
    .reduce((a, w) => a + w.inventory.food, 0);
  const availAid = state.warehouses
    .filter((w) => w.operational)
    .reduce((a, w) => a + w.inventory.firstAid, 0);

  const activeVehicles = state.vehicles.filter((v) => v.status !== 'Maintenance').length;
  const pendingDeliveries = state.deliveries.filter(
    (d) => d.status === 'Pending Approval' || d.status === 'Approved' || d.status === 'In Transit'
  ).length;
  const completedDeliveries = state.deliveries.filter((d) => d.status === 'Delivered').length;
  const criticalAlertsCount = state.alerts.filter((a) => !a.acknowledged).length;

  const rankedCommunities = rankCommunitiesByHumanitarianPriority(
    state.communities,
    state.whatIf.demandMultiplier || 1
  );

  const visibleLogs = isSimulating
    ? state.agentLogs.filter((l) => l.stepNumber <= activeStepIndex)
    : state.agentLogs;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header + Signature One-Click Trigger */}
      <div className="rounded-2xl bg-gradient-to-br from-[#0E1A33] via-[#0B1324] to-[#0A1120] border border-sky-500/30 p-5 sm:p-6 shadow-xl">
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-red-500/15 text-red-400 border border-red-500/30 text-[11px] font-semibold">
                EMERGENCY COMMAND CENTRE
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 text-[11px] font-mono-tech">
                SIMULATED DATA — RAJAMPET, AP
              </span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Autonomous Multi-Agent Logistics Control
            </h1>
            <p className="text-xs sm:text-sm text-slate-400">
              Coordinate Disaster Intelligence, Supply Reserves, Blockage-Free Routing, Fleet Dispatch & People First Priority Allocation.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => runSimulation('Rajampet Flood Autonomous Swarm')}
              disabled={isSimulating}
              className="px-5 py-3.5 rounded-xl bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white font-bold text-sm shadow-lg shadow-sky-500/30 flex items-center gap-2.5 transition transform hover:-translate-y-0.5 disabled:opacity-60 cursor-pointer"
            >
              <Play className="w-5 h-5 fill-current" />
              {isSimulating
                ? `EXECUTING STEP ${activeStepIndex}/12...`
                : 'INITIATE AUTONOMOUS EMERGENCY RESPONSE'}
            </button>

            <button
              onClick={resetSimulation}
              className="px-4 py-3.5 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-slate-200 text-sm font-semibold border border-slate-700 flex items-center gap-2 transition cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              RESET SIMULATION
            </button>
          </div>
        </div>
      </div>

      {/* KPI Statistic Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-[#0B1324] border border-slate-800">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Active Emergencies</span>
            <AlertOctagon className="w-4 h-4 text-red-400" />
          </div>
          <div className="font-display text-2xl font-bold text-white mt-1">{activeEmergencies}</div>
          <div className="text-[11px] text-red-400 mt-0.5">Severe Flood • Rajampet</div>
        </div>

        <div className="p-4 rounded-2xl bg-[#0B1324] border border-slate-800">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Affected Population</span>
            <Users className="w-4 h-4 text-amber-400" />
          </div>
          <div className="font-display text-2xl font-bold text-white mt-1">
            {affectedPop.toLocaleString()}
          </div>
          <div className="text-[11px] text-slate-400 mt-0.5">
            {state.communities.length} Priority Clusters
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#0B1324] border border-slate-800">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Available Supplies</span>
            <Package className="w-4 h-4 text-sky-400" />
          </div>
          <div className="font-display text-xl font-bold text-white mt-1">
            {availWater}W / {availFood}F / {availAid}FA
          </div>
          <div className="text-[11px] text-sky-400 mt-0.5">
            {state.warehouses.filter((w) => w.operational).length}/{state.warehouses.length} Depots Online
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#0B1324] border border-slate-800">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Active Vehicles</span>
            <Truck className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="font-display text-2xl font-bold text-white mt-1">
            {activeVehicles}/{state.vehicles.length}
          </div>
          <div className="text-[11px] text-emerald-400 mt-0.5">
            {state.vehicles.filter((v) => v.status === 'Available').length} Ready for Dispatch
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#0B1324] border border-slate-800">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Pending Deliveries</span>
            <Clock className="w-4 h-4 text-amber-400" />
          </div>
          <div className="font-display text-2xl font-bold text-white mt-1">{pendingDeliveries}</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Approval: {state.approvalStatus}</div>
        </div>

        <div className="p-4 rounded-2xl bg-[#0B1324] border border-slate-800">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Completed Deliveries</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="font-display text-2xl font-bold text-white mt-1">{completedDeliveries}</div>
          <div className="text-[11px] text-emerald-400 mt-0.5">Verified Relief Drops</div>
        </div>

        <div className="p-4 rounded-2xl bg-[#0B1324] border border-slate-800">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Critical Alerts</span>
            <AlertTriangle className="w-4 h-4 text-red-400" />
          </div>
          <div className="font-display text-2xl font-bold text-white mt-1">
            {criticalAlertsCount}
          </div>
          <div className="text-[11px] text-red-400 mt-0.5">Unacknowledged</div>
        </div>

        <div className="p-4 rounded-2xl bg-[#0B1324] border border-slate-800">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Agent Swarm Activity</span>
            <Bot className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="font-display text-2xl font-bold text-white mt-1">
            {state.agentLogs.length}/12 Steps
          </div>
          <div className="text-[11px] text-indigo-400 mt-0.5">6 Specialist Agents</div>
        </div>
      </div>

      {/* HUMAN APPROVAL GATE BANNER */}
      {state.approvalStatus === 'Pending' && state.lastReport && (
        <div className="rounded-2xl bg-amber-500/10 border-2 border-amber-500/40 p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-lg">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-amber-300 font-bold text-sm">
              <ShieldCheck className="w-5 h-5" />
              HUMAN OPERATOR APPROVAL REQUIRED BEFORE REAL-WORLD DISPATCH
            </div>
            <p className="text-xs sm:text-sm text-slate-200">
              {state.lastReport.executiveSummary}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={approveResponsePlan}
              className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold flex items-center gap-2 transition cursor-pointer"
            >
              <ThumbsUp className="w-4 h-4" />
              Approve &amp; Authorize Dispatch
            </button>
            <button
              onClick={rejectResponsePlan}
              className="px-4 py-2.5 rounded-xl bg-red-600/20 hover:bg-red-600/30 text-red-300 border border-red-500/40 text-xs sm:text-sm font-bold flex items-center gap-2 transition cursor-pointer"
            >
              <ThumbsDown className="w-4 h-4" />
              Reject Plan
            </button>
          </div>
        </div>
      )}

      {state.approvalStatus === 'Approved' && (
        <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs text-emerald-300">
          <span className="font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            Response Plan Approved by Human Operator — Relief Orders Authorized in Delivery Management.
          </span>
          <button
            onClick={() => navigate('/deliveries')}
            className="underline font-semibold hover:text-emerald-200 cursor-pointer"
          >
            Manage Active Deliveries →
          </button>
        </div>
      )}

      {/* MAIN GRID: 12-STEP WORKFLOW FEED + PRIORITY & ALERTS */}
      <div className="grid lg:grid-cols-12 gap-6">
        {/* 12-Step Autonomous Activity Feed */}
        <div className="lg:col-span-7 rounded-2xl bg-[#0B1324] border border-slate-800 p-5 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-display font-bold text-lg text-white flex items-center gap-2">
                <Activity className="w-5 h-5 text-sky-400" />
                12-Step Autonomous Swarm Execution Feed
              </h2>
              <p className="text-xs text-slate-400">
                Real-time trace of agent decisions, stock locks, and detour optimisation.
              </p>
            </div>
            <button
              onClick={() => navigate('/map')}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-sky-400 flex items-center gap-1.5 cursor-pointer"
            >
              <MapPin className="w-3.5 h-3.5" />
              View on Map
            </button>
          </div>

          {visibleLogs.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center py-12 text-center border border-dashed border-slate-800 rounded-xl px-4">
              <Bot className="w-10 h-10 text-sky-400 mb-3" />
              <div className="text-sm font-semibold text-white">
                Swarm Standing By — Ready for One-Click Execution
              </div>
              <p className="text-xs text-slate-400 max-w-md mt-1 mb-4">
                Click &ldquo;INITIATE AUTONOMOUS EMERGENCY RESPONSE&rdquo; above to run all 6 agents across the 12-step Rajampet flood relief pipeline.
              </p>
              <button
                onClick={() => runSimulation()}
                className="px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold flex items-center gap-2 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5" />
                Run Emergency Simulation
              </button>
            </div>
          ) : (
            <div className="space-y-3 max-h-[600px] overflow-y-auto pr-1">
              {visibleLogs.map((log) => (
                <div
                  key={log.id}
                  className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800/90 hover:border-sky-500/30 transition"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-sky-500/15 text-sky-400 font-mono-tech text-[11px] font-bold">
                        STEP {log.stepNumber}
                      </span>
                      <span className="text-xs font-bold text-white">{log.agentName}</span>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase ${
                        log.status === 'warning'
                          ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                          : 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                      }`}
                    >
                      {log.status}
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-sky-300 mt-1.5">{log.action}</div>
                  <div className="text-[11px] text-slate-400 mt-1">
                    <span className="text-slate-500 font-semibold">Decision:</span> {log.decision}
                  </div>
                  <div className="text-[11px] text-emerald-300/90 mt-1 font-mono-tech">
                    Result: {log.result}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: People First Priority Engine + Alerts */}
        <div className="lg:col-span-5 space-y-6">
          {/* People First Priority Engine */}
          <div className="rounded-2xl bg-[#0B1324] border border-slate-800 p-5">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h2 className="font-display font-bold text-base text-white flex items-center gap-2">
                  <ClipboardCheck className="w-4 h-4 text-amber-400" />
                  People First Priority Engine (Explainable AI)
                </h2>
                <p className="text-[11px] text-slate-400">
                  Population (25%) • Medical (25%) • Shortage (20%) • Vulnerability (15%) • Isolation (15%)
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {rankedCommunities.map((c) => (
                <div
                  key={c.id}
                  className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-sky-500/20 text-sky-300 text-xs font-bold flex items-center justify-center font-mono-tech">
                        #{c.priorityRank}
                      </span>
                      <span className="text-xs font-bold text-white">{c.name}</span>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 text-xs font-bold font-mono-tech">
                      {c.priorityScore}/100
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-amber-500 to-red-500 rounded-full"
                      style={{ width: `${c.priorityScore}%` }}
                    />
                  </div>
                  <p className="text-[11px] text-slate-400 leading-snug">{c.priorityReason}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Emergency Alerts Feed */}
          <div className="rounded-2xl bg-[#0B1324] border border-slate-800 p-5">
            <h2 className="font-display font-bold text-base text-white flex items-center gap-2 mb-3">
              <AlertTriangle className="w-4 h-4 text-red-400" />
              Emergency Alert System
            </h2>
            <div className="space-y-2.5 max-h-[260px] overflow-y-auto pr-1">
              {state.alerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`p-3 rounded-xl border text-xs ${
                    alert.acknowledged
                      ? 'bg-slate-900/40 border-slate-800/70 opacity-65'
                      : alert.category === 'Critical' || alert.category === 'Road Blockage'
                      ? 'bg-red-500/10 border-red-500/30'
                      : alert.category === 'Shortage' || alert.category === 'Vehicle Failure'
                      ? 'bg-amber-500/10 border-amber-500/30'
                      : 'bg-sky-500/10 border-sky-500/30'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-white">{alert.title}</span>
                    {!alert.acknowledged && (
                      <button
                        onClick={() => acknowledgeAlert(alert.id)}
                        className="text-[10px] px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
                      >
                        Ack
                      </button>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-300 mt-1">{alert.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
