import React from 'react';
import { MapPin, ShieldCheck, Truck, User } from 'lucide-react';
import { useSwarm } from '../context/SwarmContext';
import { VehicleStatus } from '../types/jeevansetu';

const STATUS_BADGE: Record<VehicleStatus, string> = {
  Available: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  Assigned: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
  'In Transit': 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
  Delivered: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30',
  Maintenance: 'bg-red-500/15 text-red-300 border-red-500/30',
};

export const FleetManagementPage: React.FC = () => {
  const { state, updateVehicleStatus } = useSwarm();

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0B1324] grid lg:grid-cols-12">
        <div className="lg:col-span-4 h-44 lg:h-auto">
          <img
            src="/images/relief-trucks.jpg"
            alt="Relief logistics trucks"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="lg:col-span-8 p-5 sm:p-6 flex flex-col justify-center space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-400">
            <ShieldCheck className="w-4 h-4" />
            CONFLICT-FREE DISPATCH GUARANTEE
          </div>
          <h1 className="font-display text-2xl font-bold text-white flex items-center gap-2">
            <Truck className="w-6 h-6 text-sky-400" />
            Fleet Management &amp; Vehicle Readiness
          </h1>
          <p className="text-xs sm:text-sm text-slate-400">
            Agent 4 tracks all 5 regional relief vehicles (positions clearly labelled SIMULATED POSITION), validates cargo limits, and blocks conflicting double-bookings.
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
        {state.vehicles.map((veh) => (
          <div
            key={veh.id}
            className="rounded-2xl bg-[#0B1324] border border-slate-800 p-5 space-y-4"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono-tech text-xs text-sky-400">{veh.id}</span>
                  <span className="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 text-[10px] font-mono-tech">
                    {veh.dataTag}
                  </span>
                </div>
                <h2 className="font-display font-bold text-base text-white mt-1">{veh.callSign}</h2>
                <div className="text-xs text-slate-400">{veh.type}</div>
              </div>
              <span
                className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border ${STATUS_BADGE[veh.status]}`}
              >
                {veh.status}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="p-2 rounded-xl bg-slate-900/80 border border-slate-800">
                <div className="text-[10px] text-slate-400">Max Water</div>
                <div className="font-bold text-sky-400 text-sm">{veh.maxWater}</div>
              </div>
              <div className="p-2 rounded-xl bg-slate-900/80 border border-slate-800">
                <div className="text-[10px] text-slate-400">Max Food</div>
                <div className="font-bold text-emerald-400 text-sm">{veh.maxFood}</div>
              </div>
              <div className="p-2 rounded-xl bg-slate-900/80 border border-slate-800">
                <div className="text-[10px] text-slate-400">Max Kits</div>
                <div className="font-bold text-red-400 text-sm">{veh.maxFirstAid}</div>
              </div>
            </div>

            <div className="space-y-1.5 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <span>Location: {veh.currentLocation}</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span>Operator: {veh.driverName}</span>
              </div>
              <div className="text-[11px] text-slate-400 font-mono-tech">
                Assigned Order: {veh.assignedDeliveryId ?? 'None (Uncommitted)'}
              </div>
            </div>

            <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between gap-2">
              <span className="text-[11px] text-slate-400">Manual Status:</span>
              <select
                value={veh.status}
                onChange={(e) => updateVehicleStatus(veh.id, e.target.value as VehicleStatus)}
                className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white"
              >
                <option value="Available">Available</option>
                <option value="Assigned">Assigned</option>
                <option value="In Transit">In Transit</option>
                <option value="Delivered">Delivered</option>
                <option value="Maintenance">Maintenance</option>
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
