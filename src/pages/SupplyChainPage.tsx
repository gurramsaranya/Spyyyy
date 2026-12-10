import React, { useState } from 'react';
import { AlertTriangle, Check, Package, Phone, Power, Warehouse as WarehouseIcon } from 'lucide-react';
import { useSwarm } from '../context/SwarmContext';
import { getTotalAvailableInventory, sumSupplies } from '../engine/priorityEngine';

export const SupplyChainPage: React.FC = () => {
  const { state, updateWarehouseInventory, toggleWarehouseOperational } = useSwarm();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftWater, setDraftWater] = useState(0);
  const [draftFood, setDraftFood] = useState(0);
  const [draftAid, setDraftAid] = useState(0);

  const totalStock = getTotalAvailableInventory(state.warehouses);
  const totalDemand = sumSupplies(
    state.communities.map((c) => ({
      water: Math.round(c.requiredSupplies.water * (state.whatIf.demandMultiplier || 1)),
      food: Math.round(c.requiredSupplies.food * (state.whatIf.demandMultiplier || 1)),
      firstAid: Math.round(c.requiredSupplies.firstAid * (state.whatIf.demandMultiplier || 1)),
    }))
  );

  const startEdit = (whId: string) => {
    const wh = state.warehouses.find((w) => w.id === whId);
    if (!wh) return;
    setEditingId(whId);
    setDraftWater(wh.inventory.water);
    setDraftFood(wh.inventory.food);
    setDraftAid(wh.inventory.firstAid);
  };

  const saveEdit = (whId: string) => {
    updateWarehouseInventory(whId, {
      water: Math.max(0, draftWater),
      food: Math.max(0, draftFood),
      firstAid: Math.max(0, draftAid),
    });
    setEditingId(null);
  };

  const waterShortage = Math.max(0, totalDemand.water - totalStock.water);
  const foodShortage = Math.max(0, totalDemand.food - totalStock.food);
  const aidShortage = Math.max(0, totalDemand.firstAid - totalStock.firstAid);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header Banner */}
      <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0B1324] grid lg:grid-cols-12">
        <div className="lg:col-span-4 h-44 lg:h-auto">
          <img
            src="/images/supply-warehouse.jpg"
            alt="Emergency supply warehouse"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="lg:col-span-8 p-5 sm:p-6 flex flex-col justify-center space-y-4">
          <div>
            <h1 className="font-display text-2xl font-bold text-white flex items-center gap-2">
              <Package className="w-6 h-6 text-sky-400" />
              Supply Chain &amp; Warehouse Inventory
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Agent 2 audits regional suppliers, monitors stock reserves, detects shortages, and blocks negative over-allocation.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
              <div className="text-[11px] text-slate-400">Water Stock / Need</div>
              <div className="font-display font-bold text-base sm:text-lg text-sky-400">
                {totalStock.water} / {totalDemand.water}
              </div>
              {waterShortage > 0 && (
                <div className="text-[10px] text-red-400 font-semibold">Shortage: -{waterShortage}</div>
              )}
            </div>
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
              <div className="text-[11px] text-slate-400">Food Stock / Need</div>
              <div className="font-display font-bold text-base sm:text-lg text-emerald-400">
                {totalStock.food} / {totalDemand.food}
              </div>
              {foodShortage > 0 && (
                <div className="text-[10px] text-red-400 font-semibold">Shortage: -{foodShortage}</div>
              )}
            </div>
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
              <div className="text-[11px] text-slate-400">First-Aid / Need</div>
              <div className="font-display font-bold text-base sm:text-lg text-amber-400">
                {totalStock.firstAid} / {totalDemand.firstAid}
              </div>
              {aidShortage > 0 && (
                <div className="text-[10px] text-red-400 font-semibold">Shortage: -{aidShortage}</div>
              )}
            </div>
          </div>
        </div>
      </div>

      {(waterShortage > 0 || foodShortage > 0 || aidShortage > 0) && (
        <div className="rounded-xl bg-red-500/10 border border-red-500/30 p-4 flex items-center gap-3 text-xs text-red-200">
          <AlertTriangle className="w-5 h-5 text-red-400 shrink-0" />
          <div>
            <strong>Supply Shortage Alert:</strong> Operational warehouses cannot meet 100% of current demand. Replenish stock below or let the People First Priority Engine ration supplies fairly.
          </div>
        </div>
      )}

      {/* Warehouse Cards */}
      <div className="grid md:grid-cols-3 gap-5">
        {state.warehouses.map((wh) => {
          const isEditing = editingId === wh.id;
          return (
            <div
              key={wh.id}
              className={`rounded-2xl bg-[#0B1324] border p-5 space-y-4 transition ${
                wh.operational ? 'border-slate-800' : 'border-red-500/40 opacity-80'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono-tech text-xs text-sky-400">{wh.id}</span>
                    <span className="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 text-[10px] font-mono-tech">
                      {wh.dataTag}
                    </span>
                  </div>
                  <h2 className="font-display font-bold text-lg text-white mt-1 flex items-center gap-2">
                    <WarehouseIcon className="w-4 h-4 text-sky-400" />
                    {wh.name}
                  </h2>
                  <div className="text-xs text-slate-400">{wh.location}</div>
                </div>
                <button
                  onClick={() => toggleWarehouseOperational(wh.id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold flex items-center gap-1 cursor-pointer ${
                    wh.operational
                      ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                      : 'bg-red-500/15 text-red-300 border border-red-500/30'
                  }`}
                >
                  <Power className="w-3 h-3" />
                  {wh.operational ? 'Online' : 'Offline'}
                </button>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 text-xs space-y-1">
                <div className="text-slate-400">Regional Supplier</div>
                <div className="font-semibold text-white">{wh.supplierName}</div>
                <div className="text-[11px] text-slate-400 flex items-center gap-1">
                  <Phone className="w-3 h-3 text-sky-400" /> {wh.supplierContact}
                </div>
              </div>

              {isEditing ? (
                <div className="space-y-2.5 p-3 rounded-xl bg-slate-900 border border-sky-500/40">
                  <div className="text-xs font-semibold text-sky-300">Update Depot Stock</div>
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="text-[10px] text-slate-400">Water</label>
                      <input
                        type="number"
                        min={0}
                        value={draftWater}
                        onChange={(e) => setDraftWater(Number(e.target.value))}
                        className="w-full px-2 py-1 rounded bg-slate-800 border border-slate-700 text-xs text-white"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-slate-400">Food</label>
                      <input
                        type="number"
                        min={0}
                        value={draftFood}
                        onChange={(e) => setDraftFood(Number(e.target.value))}
                        className="w-full px-2 py-1 rounded bg-slate-800 border border-slate-700 text-xs text-white"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-slate-400">First-Aid</label>
                      <input
                        type="number"
                        min={0}
                        value={draftAid}
                        onChange={(e) => setDraftAid(Number(e.target.value))}
                        className="w-full px-2 py-1 rounded bg-slate-800 border border-slate-700 text-xs text-white"
                      />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => saveEdit(wh.id)}
                      className="flex-1 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5" /> Save Stock
                    </button>
                    <button
                      onClick={() => setEditingId(null)}
                      className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 text-xs cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {[
                    {
                      label: 'Drinking Water',
                      val: wh.inventory.water,
                      init: wh.initialInventory.water,
                      bar: 'bg-sky-500',
                    },
                    {
                      label: 'Food Packets',
                      val: wh.inventory.food,
                      init: wh.initialInventory.food,
                      bar: 'bg-emerald-500',
                    },
                    {
                      label: 'First-Aid Kits',
                      val: wh.inventory.firstAid,
                      init: wh.initialInventory.firstAid,
                      bar: 'bg-red-500',
                    },
                  ].map((item) => {
                    const pct = Math.min(100, Math.round((item.val / Math.max(item.init, 1)) * 100));
                    return (
                      <div key={item.label} className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="text-slate-400">{item.label}</span>
                          <span className="font-bold text-white font-mono-tech">
                            {item.val} <span className="text-slate-500 font-normal">/ {item.init}</span>
                          </span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                          <div className={`h-full ${item.bar} rounded-full`} style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    );
                  })}

                  <button
                    onClick={() => startEdit(wh.id)}
                    className="w-full mt-2 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-300 text-xs font-semibold border border-slate-700 transition cursor-pointer"
                  >
                    Add / Update Inventory
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
