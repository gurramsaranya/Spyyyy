import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { createInitialAppState, RAJAMPET_COORDS } from '../data/rajampetScenario';
import { runAutonomousSwarm } from '../engine/swarmOrchestrator';
import { fetchRajampetWeather } from '../engine/weatherService';
import {
  AffectedCommunity,
  AppState,
  DeliveryOrder,
  DeliveryStatus,
  EmergencyReport,
  EmergencyStatus,
  SeverityLevel,
  SupplyBundle,
  SystemAlert,
  VehicleStatus,
  WhatIfScenarioConfig,
} from '../types/jeevansetu';
import { computeOptimalSimulatedRoute } from '../engine/routingEngine';

const STORAGE_KEY = 'jeevansetu_ai_state_v1';

interface NewEmergencyInput {
  title: string;
  type: EmergencyReport['type'];
  location: string;
  severity: SeverityLevel;
  affectedPopulation: number;
  requiredSupplies: SupplyBundle;
  medicalUrgency: number;
  vulnerabilityIndex: number;
  isolationHours: number;
}

interface SwarmContextValue {
  state: AppState;
  isSimulating: boolean;
  activeStepIndex: number;
  backendConnected: boolean;
  runSimulation: (label?: string) => Promise<void>;
  resetSimulation: () => Promise<void>;
  approveResponsePlan: () => void;
  rejectResponsePlan: () => void;
  createEmergency: (input: NewEmergencyInput) => void;
  updateEmergencyStatus: (id: string, status: EmergencyStatus) => void;
  updateWarehouseInventory: (warehouseId: string, inventory: SupplyBundle) => void;
  toggleWarehouseOperational: (warehouseId: string) => void;
  updateVehicleStatus: (vehicleId: string, status: VehicleStatus) => void;
  toggleRoadBlock: (edgeId: string, reason?: string) => void;
  updateDeliveryStatus: (deliveryId: string, status: DeliveryStatus) => void;
  createManualDelivery: (params: {
    communityId: string;
    warehouseId: string;
    vehicleId: string;
    supplies: SupplyBundle;
  }) => { ok: boolean; message: string };
  refreshWeather: () => Promise<void>;
  applyWhatIf: (patch: Partial<WhatIfScenarioConfig>, rerun?: boolean) => Promise<void>;
  acknowledgeAlert: (alertId: string) => void;
}

const SwarmContext = createContext<SwarmContextValue | null>(null);

function loadInitialState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as AppState;
      if (parsed && Array.isArray(parsed.emergencies) && Array.isArray(parsed.warehouses)) {
        return parsed;
      }
    }
  } catch {
    // ignore corrupt storage
  }
  return createInitialAppState();
}

export const SwarmProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(() => loadInitialState());
  const [isSimulating, setIsSimulating] = useState(false);
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [backendConnected, setBackendConnected] = useState(false);

  // Check optional Express backend once on mount
  useEffect(() => {
    let mounted = true;
    fetch('/api/health')
      .then((res) => {
        if (res.ok && mounted) setBackendConnected(true);
      })
      .catch(() => {
        if (mounted) setBackendConnected(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  // Persist to localStorage and optional Express API
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
    if (backendConnected) {
      fetch('/api/state', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ state }),
      }).catch(() => {});
    }
  }, [state, backendConnected]);

  const refreshWeather = useCallback(async () => {
    const weather = await fetchRajampetWeather(state.whatIf.severeWeatherPenalty);
    setState((prev) => ({ ...prev, weather }));
  }, [state.whatIf.severeWeatherPenalty]);

  const runSimulation = useCallback(async (label = 'Rajampet Flood Autonomous Swarm') => {
    setIsSimulating(true);
    setActiveStepIndex(1);

    const weather = await fetchRajampetWeather(state.whatIf.severeWeatherPenalty);

    // Compute full deterministic 12-step swarm output
    const nextState = runAutonomousSwarm({ ...state, weather }, label);

    // Progressive step reveal for clear live activity feed inspection (12 steps)
    for (let step = 1; step <= 12; step++) {
      setActiveStepIndex(step);
      await new Promise((resolve) => setTimeout(resolve, 110));
    }

    setState(nextState);
    setIsSimulating(false);
  }, [state]);

  const resetSimulation = useCallback(async () => {
    setIsSimulating(false);
    setActiveStepIndex(0);
    const fresh = createInitialAppState();
    setState(fresh);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      // ignore
    }
    if (backendConnected) {
      fetch('/api/reset', { method: 'POST' }).catch(() => {});
    }
  }, [backendConnected]);

  const approveResponsePlan = useCallback(() => {
    setState((prev) => {
      const updatedDeliveries = prev.deliveries.map((d) =>
        d.status === 'Pending Approval' ? { ...d, status: 'Approved' as const } : d
      );
      const updatedAgents = prev.agentStates.map((a) =>
        a.id === 'ORCHESTRATOR'
          ? {
              ...a,
              status: 'Completed' as const,
              currentTask: 'Human Operator Approved — Dispatches Authorized',
              lastResult: `${updatedDeliveries.filter((d) => d.status === 'Approved').length} deliveries cleared for dispatch`,
            }
          : a
      );
      return {
        ...prev,
        deliveries: updatedDeliveries,
        agentStates: updatedAgents,
        approvalStatus: 'Approved',
        lastReport: prev.lastReport ? { ...prev.lastReport, approvalStatus: 'Approved' } : null,
        alerts: [
          {
            id: `ALT-APR-${Date.now()}`,
            category: 'Info' as const,
            title: 'Human Operator Approved Response Plan',
            description: 'Staged relief orders have been authorized and queued for active dispatch.',
            timestamp: new Date().toISOString(),
            acknowledged: false,
          },
          ...prev.alerts,
        ].slice(0, 20),
      };
    });
  }, []);

  const rejectResponsePlan = useCallback(() => {
    setState((prev) => {
      // Restore stock and release vehicles for rejected Pending Approval drafts
      const warehouses = structuredClone(prev.warehouses);
      const rejectedIds = new Set<string>();
      for (const d of prev.deliveries) {
        if (d.status === 'Pending Approval') {
          rejectedIds.add(d.id);
          const wh = warehouses.find((w) => w.id === d.warehouseId);
          if (wh) {
            wh.inventory.water += d.supplies.water;
            wh.inventory.food += d.supplies.food;
            wh.inventory.firstAid += d.supplies.firstAid;
          }
        }
      }
      const vehicles = prev.vehicles.map((v) =>
        v.assignedDeliveryId && rejectedIds.has(v.assignedDeliveryId)
          ? { ...v, status: 'Available' as const, assignedDeliveryId: null }
          : v
      );
      const deliveries = prev.deliveries.map((d) =>
        d.status === 'Pending Approval' ? { ...d, status: 'Cancelled' as const } : d
      );
      return {
        ...prev,
        warehouses,
        vehicles,
        deliveries,
        approvalStatus: 'Rejected',
        lastReport: prev.lastReport ? { ...prev.lastReport, approvalStatus: 'Rejected' } : null,
      };
    });
  }, []);

  const createEmergency = useCallback((input: NewEmergencyInput) => {
    const id = `EMG-OP-${Date.now().toString().slice(-4)}`;
    const comId = `COM-OP-${Date.now().toString().slice(-4)}`;
    // Slightly offset near Rajampet so it maps visibly on the operations map
    const latOffset = (Math.random() - 0.5) * 0.04;
    const lngOffset = (Math.random() - 0.5) * 0.04;
    const coords = {
      lat: Number((RAJAMPET_COORDS.lat + latOffset).toFixed(4)),
      lng: Number((RAJAMPET_COORDS.lng + lngOffset).toFixed(4)),
    };

    const newEmergency: EmergencyReport = {
      id,
      title: input.title,
      type: input.type,
      location: input.location,
      district: 'Annamayya District (AP)',
      coordinates: coords,
      severity: input.severity,
      affectedPopulation: input.affectedPopulation,
      requiredSupplies: input.requiredSupplies,
      status: 'Active',
      reportedAt: new Date().toISOString(),
      weatherSummary: 'Operator-logged emergency report',
      dataTag: 'LIVE / OPERATOR REPORT',
    };

    const newCommunity: AffectedCommunity = {
      id: comId,
      emergencyId: id,
      name: input.location,
      coordinates: coords,
      affectedPopulation: input.affectedPopulation,
      medicalUrgency: input.medicalUrgency,
      vulnerabilityIndex: input.vulnerabilityIndex,
      isolationHours: input.isolationHours,
      requiredSupplies: input.requiredSupplies,
      dataTag: 'OPERATOR INPUT',
    };

    setState((prev) => ({
      ...prev,
      emergencies: [newEmergency, ...prev.emergencies],
      communities: [newCommunity, ...prev.communities],
      roadNodes: [
        ...prev.roadNodes,
        { id: comId, name: input.location, coordinates: coords },
      ],
      roadEdges: [
        ...prev.roadEdges,
        {
          id: `EDGE-RJP-${comId}`,
          from: 'JUNC-RJP',
          to: comId,
          distanceKm: 6.5,
          baseMinutes: 14,
          roadName: `Rajampet–${input.location} Access Road`,
          blocked: false,
          statusTag: 'SIMULATED CLEAR',
        },
      ],
      alerts: [
        {
          id: `ALT-NEW-${Date.now()}`,
          category: (input.severity === 'Critical' ? 'Critical' : 'Info') as SystemAlert['category'],
          title: `New ${input.severity} Emergency: ${input.title}`,
          description: `${input.affectedPopulation} residents affected at ${input.location}. Needs ${input.requiredSupplies.water}W / ${input.requiredSupplies.food}F / ${input.requiredSupplies.firstAid}FA.`,
          timestamp: new Date().toISOString(),
          acknowledged: false,
        },
        ...prev.alerts,
      ].slice(0, 20),
    }));
  }, []);

  const updateEmergencyStatus = useCallback((id: string, status: EmergencyStatus) => {
    setState((prev) => ({
      ...prev,
      emergencies: prev.emergencies.map((e) => (e.id === id ? { ...e, status } : e)),
    }));
  }, []);

  const updateWarehouseInventory = useCallback((warehouseId: string, inventory: SupplyBundle) => {
    setState((prev) => ({
      ...prev,
      warehouses: prev.warehouses.map((w) =>
        w.id === warehouseId
          ? {
              ...w,
              inventory: {
                water: Math.max(0, inventory.water),
                food: Math.max(0, inventory.food),
                firstAid: Math.max(0, inventory.firstAid),
              },
              dataTag: 'LIVE INVENTORY',
            }
          : w
      ),
    }));
  }, []);

  const toggleWarehouseOperational = useCallback((warehouseId: string) => {
    setState((prev) => ({
      ...prev,
      warehouses: prev.warehouses.map((w) =>
        w.id === warehouseId ? { ...w, operational: !w.operational } : w
      ),
    }));
  }, []);

  const updateVehicleStatus = useCallback((vehicleId: string, status: VehicleStatus) => {
    setState((prev) => ({
      ...prev,
      vehicles: prev.vehicles.map((v) =>
        v.id === vehicleId
          ? {
              ...v,
              status,
              assignedDeliveryId: status === 'Available' || status === 'Maintenance' ? null : v.assignedDeliveryId,
            }
          : v
      ),
    }));
  }, []);

  const toggleRoadBlock = useCallback((edgeId: string, reason?: string) => {
    setState((prev) => {
      const target = prev.roadEdges.find((e) => e.id === edgeId);
      const nextBlocked = target ? !target.blocked : true;
      return {
        ...prev,
        roadEdges: prev.roadEdges.map((e) =>
          e.id === edgeId
            ? {
                ...e,
                blocked: nextBlocked,
                blockReason: nextBlocked ? reason || 'Reported flood blockage by operator' : undefined,
                statusTag: nextBlocked ? 'REPORTED BLOCKED' : 'SIMULATED CLEAR',
              }
            : e
        ),
        alerts: nextBlocked && target
          ? [
              {
                id: `ALT-RD-${Date.now()}`,
                category: 'Road Blockage' as const,
                title: `Road Blocked: ${target.roadName}`,
                description: reason || 'Operator marked corridor impassable. Route optimisation updated.',
                timestamp: new Date().toISOString(),
                acknowledged: false,
              },
              ...prev.alerts,
            ].slice(0, 20)
          : prev.alerts,
      };
    });
  }, []);

  const updateDeliveryStatus = useCallback((deliveryId: string, status: DeliveryStatus) => {
    setState((prev) => {
      const target = prev.deliveries.find((d) => d.id === deliveryId);
      const deliveries = prev.deliveries.map((d) => (d.id === deliveryId ? { ...d, status } : d));

      // Keep vehicle status synchronized cleanly
      const vehicles = prev.vehicles.map((v) => {
        if (!target || v.id !== target.vehicleId) return v;
        if (status === 'In Transit') return { ...v, status: 'In Transit' as const };
        if (status === 'Delivered') {
          return {
            ...v,
            status: 'Available' as const,
            assignedDeliveryId: null,
            currentLocation: `${target.communityName} (Delivered)`,
          };
        }
        if (status === 'Cancelled') {
          return { ...v, status: 'Available' as const, assignedDeliveryId: null };
        }
        return v;
      });

      // Restore stock if cancelled
      const warehouses = structuredClone(prev.warehouses);
      if (status === 'Cancelled' && target && target.status !== 'Cancelled') {
        const wh = warehouses.find((w) => w.id === target.warehouseId);
        if (wh) {
          wh.inventory.water += target.supplies.water;
          wh.inventory.food += target.supplies.food;
          wh.inventory.firstAid += target.supplies.firstAid;
        }
      }

      return { ...prev, deliveries, vehicles, warehouses };
    });
  }, []);

  const createManualDelivery = useCallback(
    (params: {
      communityId: string;
      warehouseId: string;
      vehicleId: string;
      supplies: SupplyBundle;
    }): { ok: boolean; message: string } => {
      const community = state.communities.find((c) => c.id === params.communityId);
      const wh = state.warehouses.find((w) => w.id === params.warehouseId);
      const veh = state.vehicles.find((v) => v.id === params.vehicleId);

      if (!community || !wh || !veh) {
        return { ok: false, message: 'Invalid community, warehouse, or vehicle selection.' };
      }
      if (!wh.operational) {
        return { ok: false, message: `${wh.name} is currently offline.` };
      }
      if (veh.status !== 'Available') {
        return { ok: false, message: `${veh.callSign} is ${veh.status} and cannot accept conflicting assignments.` };
      }
      if (
        params.supplies.water > wh.inventory.water ||
        params.supplies.food > wh.inventory.food ||
        params.supplies.firstAid > wh.inventory.firstAid
      ) {
        return { ok: false, message: `Insufficient stock in ${wh.name}. Negative inventory is blocked.` };
      }
      if (
        params.supplies.water > veh.maxWater ||
        params.supplies.food > veh.maxFood ||
        params.supplies.firstAid > veh.maxFirstAid
      ) {
        return {
          ok: false,
          message: `Cargo exceeds ${veh.callSign} capacity (${veh.maxWater}W / ${veh.maxFood}F / ${veh.maxFirstAid}FA).`,
        };
      }

      const route = computeOptimalSimulatedRoute(
        wh.nodeId,
        community.id,
        state.roadNodes,
        state.roadEdges,
        {
          extraBlockedEdgeId: state.whatIf.extraBlockedEdgeId,
          weatherSpeedPenalty: state.whatIf.severeWeatherPenalty,
        }
      );
      if (!route) {
        return { ok: false, message: 'No passable route found avoiding blocked roads.' };
      }

      const id = `DLV-MAN-${Date.now().toString().slice(-4)}`;
      const order: DeliveryOrder = {
        id,
        emergencyId: community.emergencyId,
        communityId: community.id,
        communityName: community.name,
        warehouseId: wh.id,
        warehouseName: wh.name,
        vehicleId: veh.id,
        vehicleCallSign: veh.callSign,
        supplies: params.supplies,
        route,
        priorityScore: community.priorityScore ?? 75,
        priorityReason: community.priorityReason ?? 'Operator manual dispatch',
        warehouseReason: `Manual selection from ${wh.name}`,
        vehicleReason: `Manual assignment of ${veh.callSign}`,
        routeReason: `Path: ${route.pathNames.join(' -> ')}`,
        estimatedArrivalMinutes: route.estimatedMinutes,
        status: 'Approved',
        createdAt: new Date().toISOString(),
      };

      setState((prev) => ({
        ...prev,
        warehouses: prev.warehouses.map((w) =>
          w.id === wh.id
            ? {
                ...w,
                inventory: {
                  water: w.inventory.water - params.supplies.water,
                  food: w.inventory.food - params.supplies.food,
                  firstAid: w.inventory.firstAid - params.supplies.firstAid,
                },
              }
            : w
        ),
        vehicles: prev.vehicles.map((v) =>
          v.id === veh.id ? { ...v, status: 'Assigned', assignedDeliveryId: id } : v
        ),
        deliveries: [order, ...prev.deliveries],
      }));

      return { ok: true, message: `Created relief order ${id} (${route.totalDistanceKm} km, ${route.estimatedMinutes} min).` };
    },
    [state]
  );

  const applyWhatIf = useCallback(
    async (patch: Partial<WhatIfScenarioConfig>, rerun = true) => {
      const nextWhatIf = { ...state.whatIf, ...patch };
      const weather = await fetchRajampetWeather(nextWhatIf.severeWeatherPenalty);
      const baseWithWhatIf: AppState = {
        ...state,
        weather,
        whatIf: nextWhatIf,
      };
      if (rerun) {
        const updated = runAutonomousSwarm(baseWithWhatIf, 'What-If Stress Simulation');
        setState(updated);
      } else {
        setState(baseWithWhatIf);
      }
    },
    [state]
  );

  const acknowledgeAlert = useCallback((alertId: string) => {
    setState((prev) => ({
      ...prev,
      alerts: prev.alerts.map((a) => (a.id === alertId ? { ...a, acknowledged: true } : a)),
    }));
  }, []);

  return (
    <SwarmContext.Provider
      value={{
        state,
        isSimulating,
        activeStepIndex,
        backendConnected,
        runSimulation,
        resetSimulation,
        approveResponsePlan,
        rejectResponsePlan,
        createEmergency,
        updateEmergencyStatus,
        updateWarehouseInventory,
        toggleWarehouseOperational,
        updateVehicleStatus,
        toggleRoadBlock,
        updateDeliveryStatus,
        createManualDelivery,
        refreshWeather,
        applyWhatIf,
        acknowledgeAlert,
      }}
    >
      {children}
    </SwarmContext.Provider>
  );
};

export function useSwarm() {
  const ctx = useContext(SwarmContext);
  if (!ctx) throw new Error('useSwarm must be used within SwarmProvider');
  return ctx;
}
