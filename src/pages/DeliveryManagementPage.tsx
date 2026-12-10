import React, { useState } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  Clock,
  PlusCircle,
  Route as RouteIcon,
  ShieldAlert,
  Truck,
} from 'lucide-react';
import { useSwarm } from '../context/SwarmContext';
import { DeliveryStatus } from '../types/jeevansetu';

const DELIVERY_COLORS: Record<DeliveryStatus, string> = {
  'Pending Approval': 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  Approved: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
  'In Transit': 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
  Delivered: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  Cancelled: 'bg-red-500/15 text-red-300 border-red-500/30',
};

export const DeliveryManagementPage: React.FC = () => {
  const { state, updateDeliveryStatus, createManualDelivery, approveResponsePlan } = useSwarm();

  const [communityId, setCommunityId] = useState(state.communities[0]?.id ?? '');
  const [warehouseId, setWarehouseId] = useState(state.warehouses[0]?.id ?? '');
  const [vehicleId, setVehicleId] = useState(state.vehicles[0]?.id ?? '');
  const [water, setWater] = useState(100);
  const [food, setFood] = useState(80);
  const [firstAid, setFirstAid] = useState(15);
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null);

  const handleManualCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const res = createManualDelivery({
      communityId,
      warehouseId,
      vehicleId,
      supplies: { water, food, firstAid },
    });
    setNotice({ ok: res.ok, text: res.message });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-white flex items-center gap-2">
            <ClipboardCheck className="w-6 h-6 text-sky-400" />
            Delivery Management &amp; Dispatch Tracking
          </h1>
          <p className="text-xs sm:text-sm text-slate-400">
            Inspect explainable assignments, routes avoiding blocked roads, and progress deliveries from Pending Approval to Delivered.
          </p>
        </div>
        {state.approvalStatus === 'Pending' && (
          <button
            onClick={approveResponsePlan}
            className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-2 cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            Approve Pending Orders
          </button>
        )}
      </div>

      {/* Manual Relief Order Creator */}
      <form
        onSubmit={handleManualCreate}
        className="rounded-2xl bg-[#0B1324] border border-slate-800 p-5 space-y-4"
      >
        <div className="flex items-center justify-between">
          <h2 className="font-display font-bold text-base text-white flex items-center gap-2">
            <PlusCircle className="w-4 h-4 text-sky-400" />
            Create Manual Relief Delivery Order
          </h2>
          <span className="text-[11px] text-slate-400">
            Validates stock &amp; vehicle conflicts automatically
          </span>
        </div>

        {notice && (
          <div
            className={`p-3 rounded-xl text-xs border ${
              notice.ok
                ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300'
                : 'bg-red-500/15 border-red-500/30 text-red-300'
            }`}
          >
            {notice.text}
          </div>
        )}

        <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-3">
          <div className="lg:col-span-2">
            <label className="block text-[11px] text-slate-400 mb-1">Destination Community</label>
            <select
              value={communityId}
              onChange={(e) => setCommunityId(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white"
            >
              {state.communities.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] text-slate-400 mb-1">Warehouse</label>
            <select
              value={warehouseId}
              onChange={(e) => setWarehouseId(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white"
            >
              {state.warehouses.map((w) => (
                <option key={w.id} value={w.id}>
                  {w.name} ({w.inventory.water}W)
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] text-slate-400 mb-1">Vehicle</label>
            <select
              value={vehicleId}
              onChange={(e) => setVehicleId(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white"
            >
              {state.vehicles.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.callSign} ({v.status})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-3 gap-1.5">
            <div>
              <label className="block text-[10px] text-slate-400 mb-1">Water</label>
              <input
                type="number"
                min={0}
                value={water}
                onChange={(e) => setWater(Number(e.target.value))}
                className="w-full px-2 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white"
              />
            </div>
            <div>
              <label className="block text-[10px] text-slate-400 mb-1">Food</label>
              <input
                type="number"
                min={0}
                value={food}
                onChange={(e) => setFood(Number(e.target.value))}
                className="w-full px-2 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white"
              />
            </div>
            <div>
              <label className="block text-[10px] text-slate-400 mb-1">Kits</label>
              <input
                type="number"
                min={0}
                value={firstAid}
                onChange={(e) => setFirstAid(Number(e.target.value))}
                className="w-full px-2 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white"
              />
            </div>
          </div>

          <div className="flex items-end">
            <button
              type="submit"
              className="w-full py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold cursor-pointer"
            >
              Dispatch Order
            </button>
          </div>
        </div>
      </form>

      {/* Active Delivery Orders */}
      {state.deliveries.length === 0 ? (
        <div className="rounded-2xl bg-[#0B1324] border border-dashed border-slate-800 p-10 text-center text-sm text-slate-400">
          No delivery orders staged yet. Run the Autonomous Emergency Response in the Command Centre or create a manual dispatch above.
        </div>
      ) : (
        <div className="space-y-4">
          {state.deliveries.map((d) => (
            <div
              key={d.id}
              className="rounded-2xl bg-[#0B1324] border border-slate-800 p-5 space-y-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono-tech text-xs font-bold text-sky-400">{d.id}</span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${DELIVERY_COLORS[d.status]}`}
                    >
                      {d.status}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px] font-mono-tech">
                      {d.route.sourceMode}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-white mt-1">
                    {d.warehouseName} → {d.communityName}
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {d.status === 'Approved' && (
                    <button
                      onClick={() => updateDeliveryStatus(d.id, 'In Transit')}
                      className="px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold cursor-pointer"
                    >
                      Mark In Transit
                    </button>
                  )}
                  {(d.status === 'Approved' || d.status === 'In Transit') && (
                    <button
                      onClick={() => updateDeliveryStatus(d.id, 'Delivered')}
                      className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold cursor-pointer"
                    >
                      Mark Delivered
                    </button>
                  )}
                  {d.status !== 'Delivered' && d.status !== 'Cancelled' && (
                    <button
                      onClick={() => updateDeliveryStatus(d.id, 'Cancelled')}
                      className="px-3 py-1.5 rounded-lg bg-red-600/20 hover:bg-red-600/30 text-red-300 border border-red-500/30 text-xs font-semibold cursor-pointer"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>

              <div className="grid sm:grid-cols-4 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <div className="text-slate-400 flex items-center gap-1">
                    <Truck className="w-3.5 h-3.5 text-sky-400" /> Assigned Vehicle
                  </div>
                  <div className="font-semibold text-white mt-1">{d.vehicleCallSign}</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <div className="text-slate-400">Cargo Manifest</div>
                  <div className="font-bold text-emerald-400 mt-1 font-mono-tech">
                    {d.supplies.water}W • {d.supplies.food}F • {d.supplies.firstAid}FA
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <div className="text-slate-400 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-amber-400" /> Est. Arrival
                  </div>
                  <div className="font-semibold text-white mt-1">
                    {d.estimatedArrivalMinutes} mins ({d.route.totalDistanceKm} km)
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <div className="text-slate-400 flex items-center gap-1">
                    <RouteIcon className="w-3.5 h-3.5 text-cyan-400" /> Priority Score
                  </div>
                  <div className="font-bold text-amber-300 mt-1">{d.priorityScore}/100</div>
                </div>
              </div>

              {/* Explainable AI Decisions */}
              <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1.5 text-xs">
                <div className="font-semibold text-sky-300">Explainable AI Dispatch Reasoning</div>
                <div className="text-slate-300">• <strong>Priority:</strong> {d.priorityReason}</div>
                <div className="text-slate-300">• <strong>Warehouse:</strong> {d.warehouseReason}</div>
                <div className="text-slate-300">• <strong>Vehicle:</strong> {d.vehicleReason}</div>
                <div className="text-slate-300">• <strong>Route:</strong> {d.routeReason}</div>
                <div className="text-[11px] text-amber-300 flex items-center gap-1.5 pt-1">
                  <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                  {d.route.safetyDisclaimer}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
