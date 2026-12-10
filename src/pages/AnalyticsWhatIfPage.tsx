import React from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  AlertTriangle,
  BarChart3,
  Download,
  FileText,
  FlaskConical,
  Printer,
  RotateCcw,
} from 'lucide-react';
import { useSwarm } from '../context/SwarmContext';
import { rankCommunitiesByHumanitarianPriority } from '../engine/priorityEngine';
import { buildMarkdownReport, downloadTextFile } from '../engine/reportGenerator';

const PIE_COLORS = ['#F59E0B', '#0EA5E9', '#06B6D4', '#10B981', '#EF4444'];

export const AnalyticsWhatIfPage: React.FC = () => {
  const { state, applyWhatIf, resetSimulation } = useSwarm();

  const ranked = rankCommunitiesByHumanitarianPriority(
    state.communities,
    state.whatIf.demandMultiplier || 1
  );

  const communityChartData = ranked.map((c) => {
    const matchedDeliveries = state.deliveries.filter(
      (d) => d.communityId === c.id && d.status !== 'Cancelled'
    );
    const allocatedWater = matchedDeliveries.reduce((a, d) => a + d.supplies.water, 0);
    const allocatedFood = matchedDeliveries.reduce((a, d) => a + d.supplies.food, 0);
    return {
      name: c.name.split(' ')[0],
      Priority: c.priorityScore,
      WaterNeed: c.scaledSupplies.water,
      WaterAllocated: allocatedWater,
      FoodNeed: c.scaledSupplies.food,
      FoodAllocated: allocatedFood,
    };
  });

  const warehouseChartData = state.warehouses.map((w) => ({
    name: w.name.split(' ')[0],
    Water: w.operational ? w.inventory.water : 0,
    Food: w.operational ? w.inventory.food : 0,
    FirstAid: w.operational ? w.inventory.firstAid : 0,
  }));

  const statusCounts = ['Pending Approval', 'Approved', 'In Transit', 'Delivered', 'Cancelled']
    .map((status) => ({
      name: status,
      value: state.deliveries.filter((d) => d.status === status).length,
    }))
    .filter((d) => d.value > 0);

  const handleDownloadReport = () => {
    const md = buildMarkdownReport(state);
    downloadTextFile(`jeevansetu-operational-report-${Date.now()}.md`, md);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-white flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-sky-400" />
            Analytics, What-If Disaster Simulator &amp; Reports
          </h1>
          <p className="text-xs sm:text-sm text-slate-400">
            Stress-test logistics resilience under disruptions, inspect distribution metrics, and export operational reports.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={handleDownloadReport}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-2 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Download Report (.md)
          </button>
          <button
            onClick={() => window.print()}
            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 flex items-center gap-2 cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            Print
          </button>
        </div>
      </div>

      {/* WHAT-IF DISASTER SIMULATOR */}
      <div className="rounded-2xl bg-gradient-to-br from-[#0F1B33] to-[#0B1324] border border-amber-500/30 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display font-bold text-lg text-white flex items-center gap-2">
              <FlaskConical className="w-5 h-5 text-amber-400" />
              What-If Disaster Stress Simulator
            </h2>
            <p className="text-xs text-slate-400">
              Toggle real-world disruptions below — all 6 agents immediately recompute allocations, vehicles, and detour routes.
            </p>
          </div>
          <button
            onClick={resetSimulation}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Clear &amp; Reset Baseline
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div>
            <label className="block text-[11px] text-slate-400 mb-1">
              1. Warehouse Unavailable?
            </label>
            <select
              value={state.whatIf.disableWarehouseId ?? ''}
              onChange={(e) =>
                applyWhatIf({ disableWarehouseId: e.target.value || null }, true)
              }
              className="w-full px-2.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white"
            >
              <option value="">All 3 Depots Online</option>
              {state.warehouses.map((w) => (
                <option key={w.id} value={w.id}>
                  Disable {w.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] text-slate-400 mb-1">
              2. Extra Road Blocked?
            </label>
            <select
              value={state.whatIf.extraBlockedEdgeId ?? ''}
              onChange={(e) =>
                applyWhatIf({ extraBlockedEdgeId: e.target.value || null }, true)
              }
              className="w-full px-2.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white"
            >
              <option value="">Baseline (1 Blocked Road)</option>
              {state.roadEdges
                .filter((r) => !r.blocked)
                .map((r) => (
                  <option key={r.id} value={r.id}>
                    Block: {r.roadName}
                  </option>
                ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] text-slate-400 mb-1">
              3. Vehicle Breakdown?
            </label>
            <select
              value={state.whatIf.brokenVehicleId ?? ''}
              onChange={(e) =>
                applyWhatIf({ brokenVehicleId: e.target.value || null }, true)
              }
              className="w-full px-2.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white"
            >
              <option value="">All 5 Vehicles Healthy</option>
              {state.vehicles.map((v) => (
                <option key={v.id} value={v.id}>
                  Breakdown: {v.callSign}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] text-slate-400 mb-1">
              4. Demand Surge?
            </label>
            <select
              value={String(state.whatIf.demandMultiplier)}
              onChange={(e) =>
                applyWhatIf({ demandMultiplier: Number(e.target.value) }, true)
              }
              className="w-full px-2.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white"
            >
              <option value="1">Normal Demand (1.0x)</option>
              <option value="1.35">Moderate Surge (+35%)</option>
              <option value="1.6">Extreme Surge (+60%)</option>
            </select>
          </div>

          <div className="flex flex-col justify-end">
            <button
              onClick={() =>
                applyWhatIf(
                  { severeWeatherPenalty: !state.whatIf.severeWeatherPenalty },
                  true
                )
              }
              className={`w-full py-2 px-3 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                state.whatIf.severeWeatherPenalty
                  ? 'bg-red-500/20 text-red-300 border-red-500/40'
                  : 'bg-slate-900 text-slate-300 border-slate-700 hover:bg-slate-800'
              }`}
            >
              5. Weather Worsens:{' '}
              {state.whatIf.severeWeatherPenalty ? 'ACTIVE (+35% ETA)' : 'OFF'}
            </button>
          </div>
        </div>
      </div>

      {/* ANALYTICS CHARTS */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Chart 1: Resource Distribution vs Demand */}
        <div className="rounded-2xl bg-[#0B1324] border border-slate-800 p-5">
          <h3 className="font-display font-bold text-base text-white mb-4">
            Water Demand vs Allocated Relief by Community
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={communityChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    color: '#f8fafc',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="WaterNeed" name="Water Requested" fill="#F59E0B" radius={[4, 4, 0, 0]} />
                <Bar dataKey="WaterAllocated" name="Water Allocated" fill="#0EA5E9" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Remaining Warehouse Inventory */}
        <div className="rounded-2xl bg-[#0B1324] border border-slate-800 p-5">
          <h3 className="font-display font-bold text-base text-white mb-4">
            Remaining Operational Warehouse Stock
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={warehouseChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    color: '#f8fafc',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="Water" fill="#38BDF8" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Food" fill="#10B981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="FirstAid" fill="#EF4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 3: Priority Scores */}
        <div className="rounded-2xl bg-[#0B1324] border border-slate-800 p-5">
          <h3 className="font-display font-bold text-base text-white mb-4">
            People First Humanitarian Priority Scores (0–100)
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={communityChartData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis type="number" domain={[0, 100]} stroke="#94a3b8" fontSize={11} />
                <YAxis dataKey="name" type="category" stroke="#94a3b8" fontSize={11} width={90} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    color: '#f8fafc',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="Priority" name="Priority Score" fill="#A855F7" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 4: Delivery Status Breakdown */}
        <div className="rounded-2xl bg-[#0B1324] border border-slate-800 p-5">
          <h3 className="font-display font-bold text-base text-white mb-4">
            Delivery Order &amp; Fleet Status Distribution
          </h3>
          {statusCounts.length === 0 ? (
            <div className="h-64 flex flex-col items-center justify-center text-xs text-slate-400 border border-dashed border-slate-800 rounded-xl">
              <AlertTriangle className="w-6 h-6 text-amber-400 mb-2" />
              Run the Autonomous Simulation to generate delivery completion charts.
            </div>
          ) : (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusCounts}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    label
                  >
                    {statusCounts.map((_entry, idx) => (
                      <Cell key={idx} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      borderColor: '#334155',
                      color: '#f8fafc',
                      fontSize: '12px',
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      {/* OPERATIONAL REPORT PREVIEW */}
      <div className="rounded-2xl bg-[#0B1324] border border-slate-800 p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display font-bold text-base text-white flex items-center gap-2">
            <FileText className="w-4 h-4 text-emerald-400" />
            Integrated Operational Report Preview
          </h2>
          <span className="text-[11px] font-mono-tech text-slate-400">
            Approval: {state.approvalStatus}
          </span>
        </div>
        <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 overflow-x-auto whitespace-pre-wrap font-mono-tech max-h-80 overflow-y-auto">
          {buildMarkdownReport(state)}
        </pre>
      </div>
    </div>
  );
};
