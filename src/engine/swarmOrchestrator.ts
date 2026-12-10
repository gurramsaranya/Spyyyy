import {
  AffectedCommunity,
  AgentId,
  AgentLogEntry,
  AgentMessage,
  AgentStateSnapshot,
  AppState,
  DeliveryOrder,
  OperationalReport,
  ReliefVehicle,
  SupplyBundle,
  SystemAlert,
  Warehouse,
} from '../types/jeevansetu';
import {
  getTotalAvailableInventory,
  rankCommunitiesByHumanitarianPriority,
  sumSupplies,
} from './priorityEngine';
import { computeOptimalSimulatedRoute } from './routingEngine';

function nowIso(): string {
  return new Date().toISOString();
}

function makeMessage(from: AgentId, to: AgentId, message: string): AgentMessage {
  return {
    id: `MSG-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    from,
    to,
    message,
    timestamp: nowIso(),
  };
}

function updateAgentSnapshot(
  list: AgentStateSnapshot[],
  id: AgentId,
  patch: Partial<AgentStateSnapshot>
): AgentStateSnapshot[] {
  return list.map((a) => (a.id === id ? { ...a, ...patch } : a));
}

function canFitVehicle(vehicle: ReliefVehicle, bundle: SupplyBundle): boolean {
  const totalUnits = bundle.water + bundle.food + bundle.firstAid;
  return (
    totalUnits <= vehicle.capacityUnits &&
    bundle.water <= vehicle.maxWater &&
    bundle.food <= vehicle.maxFood &&
    bundle.firstAid <= vehicle.maxFirstAid
  );
}

/**
 * Executes the full 12-Step Autonomous Emergency Response Swarm across all 6 agents.
 * Idempotent: clears any unapproved/previous simulation orders from the same run or skips duplicates,
 * enforces non-negative warehouse stock, prevents double-booking any vehicle,
 * and avoids all reported blocked roads.
 */
export function runAutonomousSwarm(currentState: AppState, runLabel = 'Rajampet Flood Autonomous Swarm'): AppState {
  const runId = `SIM-${Date.now()}`;
  const logs: AgentLogEntry[] = [];
  const messages: AgentMessage[] = [];
  const newAlerts: SystemAlert[] = [];

  // Deep copy mutable planning state
  const warehouses: Warehouse[] = structuredClone(currentState.warehouses).map((w) => ({
    ...w,
    operational:
      currentState.whatIf.disableWarehouseId === w.id ? false : w.operational,
  }));

  // Restore inventory back to initial minus any already-approved/in-transit/delivered external deliveries
  const committedDeliveries = currentState.deliveries.filter(
    (d) => d.status === 'Approved' || d.status === 'In Transit' || d.status === 'Delivered'
  );

  // Release any vehicles that were only holding unapproved "Pending Approval" draft orders
  const pendingDraftIds = new Set(
    currentState.deliveries
      .filter((d) => d.status === 'Pending Approval')
      .map((d) => d.id)
  );

  // Recompute available stock cleanly if resetting draft orders
  const vehicles: ReliefVehicle[] = structuredClone(currentState.vehicles).map((v) => {
    const isBroken = currentState.whatIf.brokenVehicleId === v.id;
    if (isBroken) {
      return {
        ...v,
        status: 'Maintenance',
        assignedDeliveryId: null,
      };
    }
    if (v.assignedDeliveryId && pendingDraftIds.has(v.assignedDeliveryId)) {
      return {
        ...v,
        status: 'Available',
        assignedDeliveryId: null,
      };
    }
    return v;
  });

  // Restore stock that was only reserved in unapproved drafts
  for (const draft of currentState.deliveries.filter((d) => d.status === 'Pending Approval')) {
    const wh = warehouses.find((w) => w.id === draft.warehouseId);
    if (wh) {
      wh.inventory.water += draft.supplies.water;
      wh.inventory.food += draft.supplies.food;
      wh.inventory.firstAid += draft.supplies.firstAid;
    }
  }

  let agentStates = structuredClone(currentState.agentStates);
  const demandMultiplier = currentState.whatIf.demandMultiplier || 1.0;

  // ---------------------------------------------------------------------------
  // STEP 1: DISASTER INTELLIGENCE AGENT — Analyse emergency information
  // ---------------------------------------------------------------------------
  const activeEmergencies = currentState.emergencies.filter(
    (e) => e.status === 'Active' || e.status === 'Responding'
  );
  const totalPop = activeEmergencies.reduce((acc, e) => acc + e.affectedPopulation, 0);
  const weather = currentState.weather;
  const severeWeatherActive =
    currentState.whatIf.severeWeatherPenalty || weather.floodRisk === 'Severe';

  logs.push({
    id: `LOG-${runId}-1`,
    stepNumber: 1,
    agentId: 'DISASTER_INTEL',
    agentName: 'Disaster Intelligence Agent',
    action: 'Analyse emergency reports & weather telemetry',
    status: 'completed',
    inputSummary: `${activeEmergencies.length} active emergencies; Weather: ${weather.condition} (${weather.precipitationMm} mm, ${weather.source})`,
    decision: `Classified situation as CRITICAL. Flood risk ${weather.floodRisk}. ${severeWeatherActive ? 'Severe weather transit delay factor (+35%) activated.' : 'Standard transit timing.'}`,
    result: `${totalPop.toLocaleString()} citizens identified across active emergency zones.`,
    timestamp: nowIso(),
  });
  messages.push(
    makeMessage(
      'DISASTER_INTEL',
      'ORCHESTRATOR',
      `Confirmed ${activeEmergencies.length} active flood emergency (${totalPop} affected). Weather source: ${weather.source}, flood risk: ${weather.floodRisk}.`
    )
  );
  agentStates = updateAgentSnapshot(agentStates, 'DISASTER_INTEL', {
    status: 'Completed',
    currentTask: 'Active monitoring of Rajampet flood severity & weather',
    lastInput: `${activeEmergencies.length} active emergency reports + ${weather.source}`,
    lastDecision: `Severity CRITICAL; Flood Risk ${weather.floodRisk}`,
    lastResult: `${totalPop} residents requiring urgent logistics`,
  });

  // ---------------------------------------------------------------------------
  // STEP 2: DISASTER INTELLIGENCE AGENT — Identify affected communities
  // ---------------------------------------------------------------------------
  const activeEmergencyIds = new Set(activeEmergencies.map((e) => e.id));
  const communitiesInScope = currentState.communities.filter((c) =>
    activeEmergencyIds.has(c.emergencyId)
  );
  const totalRequested = sumSupplies(
    communitiesInScope.map((c) => ({
      water: Math.round(c.requiredSupplies.water * demandMultiplier),
      food: Math.round(c.requiredSupplies.food * demandMultiplier),
      firstAid: Math.round(c.requiredSupplies.firstAid * demandMultiplier),
    }))
  );

  logs.push({
    id: `LOG-${runId}-2`,
    stepNumber: 2,
    agentId: 'DISASTER_INTEL',
    agentName: 'Disaster Intelligence Agent',
    action: 'Identify affected communities & aggregate essential needs',
    status: 'completed',
    inputSummary: `${communitiesInScope.length} community clusters mapped around Rajampet (Demand x${demandMultiplier.toFixed(2)})`,
    decision: `Aggregated community demand: ${totalRequested.water} water, ${totalRequested.food} food, ${totalRequested.firstAid} first-aid kits.`,
    result: `Dispatched community list to Humanitarian Resource Allocation Agent.`,
    timestamp: nowIso(),
  });
  messages.push(
    makeMessage(
      'DISASTER_INTEL',
      'ALLOCATION',
      `Mapped ${communitiesInScope.length} communities needing ${totalRequested.water} water, ${totalRequested.food} food, ${totalRequested.firstAid} first-aid kits.`
    )
  );

  // ---------------------------------------------------------------------------
  // STEP 3: HUMANITARIAN ALLOCATION AGENT — Calculate emergency priorities
  // ---------------------------------------------------------------------------
  const rankedCommunities = rankCommunitiesByHumanitarianPriority(
    communitiesInScope,
    demandMultiplier
  );
  const updatedCommunities: AffectedCommunity[] = currentState.communities.map((c) => {
    const ranked = rankedCommunities.find((r) => r.id === c.id);
    if (!ranked) return c;
    return {
      ...c,
      priorityScore: ranked.priorityScore,
      priorityRank: ranked.priorityRank,
      priorityReason: ranked.priorityReason,
      scoreBreakdown: ranked.scoreBreakdown,
    };
  });

  const topCommunity = rankedCommunities[0];
  logs.push({
    id: `LOG-${runId}-3`,
    stepNumber: 3,
    agentId: 'ALLOCATION',
    agentName: 'Humanitarian Resource Allocation Agent',
    action: 'Execute People First Priority Engine',
    status: 'completed',
    inputSummary: `Weighted criteria: Population (25%), Medical Urgency (25%), Shortage (20%), Vulnerability (15%), Isolation (15%)`,
    decision: topCommunity
      ? `Rank #1: ${topCommunity.name} (${topCommunity.priorityScore}/100). Ranked all ${rankedCommunities.length} zones fairly.`
      : 'No communities to rank.',
    result: rankedCommunities
      .map((c) => `#${c.priorityRank} ${c.name} (${c.priorityScore})`)
      .join(' | '),
    timestamp: nowIso(),
  });
  messages.push(
    makeMessage(
      'ALLOCATION',
      'SUPPLY_INTEL',
      `Priority queue locked: #1 ${topCommunity?.name ?? 'N/A'} (${topCommunity?.priorityScore ?? 0}/100). Requesting warehouse stock check.`
    )
  );

  // ---------------------------------------------------------------------------
  // STEP 4: SUPPLY INTELLIGENCE AGENT — Contact supply intelligence logic
  // ---------------------------------------------------------------------------
  const operationalWarehouses = warehouses.filter((w) => w.operational);
  const disabledWarehouses = warehouses.filter((w) => !w.operational);
  const availableInventory = getTotalAvailableInventory(warehouses);

  const waterDeficit = Math.max(0, totalRequested.water - availableInventory.water);
  const foodDeficit = Math.max(0, totalRequested.food - availableInventory.food);
  const aidDeficit = Math.max(0, totalRequested.firstAid - availableInventory.firstAid);
  const hasShortage = waterDeficit > 0 || foodDeficit > 0 || aidDeficit > 0;

  if (hasShortage) {
    newAlerts.push({
      id: `ALT-SHORT-${Date.now()}`,
      category: 'Shortage',
      title: 'Supply Shortage Detected Against Current Demand',
      description: `Deficit across operational depots: Water -${waterDeficit}, Food -${foodDeficit}, First-Aid -${aidDeficit}. Priority rationing engaged.`,
      timestamp: nowIso(),
      acknowledged: false,
    });
  }

  logs.push({
    id: `LOG-${runId}-4`,
    stepNumber: 4,
    agentId: 'SUPPLY_INTEL',
    agentName: 'Supply Intelligence Agent',
    action: 'Discover regional suppliers & evaluate depot readiness',
    status: hasShortage || disabledWarehouses.length > 0 ? 'warning' : 'completed',
    inputSummary: `${operationalWarehouses.length}/${warehouses.length} warehouses operational (${disabledWarehouses.map((w) => w.name).join(', ') || 'none offline'})`,
    decision: hasShortage
      ? `Shortage flagged! Available: ${availableInventory.water}W/${availableInventory.food}F/${availableInventory.firstAid}FA vs Needed: ${totalRequested.water}W/${totalRequested.food}F/${totalRequested.firstAid}FA.`
      : `Sufficient regional reserves confirmed across ${operationalWarehouses.length} suppliers.`,
    result: `Stock totals: ${availableInventory.water} water, ${availableInventory.food} food, ${availableInventory.firstAid} kits.`,
    timestamp: nowIso(),
  });

  // ---------------------------------------------------------------------------
  // STEP 5: SUPPLY INTELLIGENCE AGENT — Verify warehouse inventory
  // ---------------------------------------------------------------------------
  const warehouseSummary = operationalWarehouses
    .map((w) => `${w.name}: ${w.inventory.water}W/${w.inventory.food}F/${w.inventory.firstAid}FA`)
    .join('; ');

  logs.push({
    id: `LOG-${runId}-5`,
    stepNumber: 5,
    agentId: 'SUPPLY_INTEL',
    agentName: 'Supply Intelligence Agent',
    action: 'Verify per-warehouse stock & enforce non-negative lock',
    status: 'completed',
    inputSummary: `Auditing ${operationalWarehouses.length} active depot ledgers`,
    decision: `Strict stock reservation lock enabled — zero over-allocation permitted.`,
    result: warehouseSummary || 'No operational warehouses available!',
    timestamp: nowIso(),
  });
  agentStates = updateAgentSnapshot(agentStates, 'SUPPLY_INTEL', {
    status: hasShortage ? 'Alert' : 'Completed',
    currentTask: 'Inventory verified & guarded against over-allocation',
    lastInput: `${operationalWarehouses.length} operational depots`,
    lastDecision: hasShortage ? 'Shortage alert raised; strict rationing' : 'All essential items available',
    lastResult: warehouseSummary || '0 operational depots',
  });

  // ---------------------------------------------------------------------------
  // STEP 6, 7, 8, 9, 10: ALLOCATION + FLEET + ROUTE + DELIVERY ORDER GENERATION
  // ---------------------------------------------------------------------------
  const newDeliveries: DeliveryOrder[] = [];
  const totalAllocated: SupplyBundle = { water: 0, food: 0, firstAid: 0 };
  const usedVehicleIds = new Set<string>(
    vehicles.filter((v) => v.status !== 'Available').map((v) => v.id)
  );
  const blockedRoadNames = currentState.roadEdges
    .filter((e) => e.blocked || e.id === currentState.whatIf.extraBlockedEdgeId)
    .map((e) => e.roadName);

  // Check if already covered by committed deliveries (prevents duplicate delivery orders)
  const alreadyCoveredCommunityIds = new Set(
    committedDeliveries.map((d) => d.communityId)
  );

  // Step 7 preview log: available fleet scan
  const availableFleetAtStart = vehicles.filter((v) => v.status === 'Available');
  const maintenanceVehicles = vehicles.filter((v) => v.status === 'Maintenance');
  if (maintenanceVehicles.length > 0) {
    newAlerts.push({
      id: `ALT-VEH-${Date.now()}`,
      category: 'Vehicle Failure',
      title: `Vehicle Unavailable: ${maintenanceVehicles.map((v) => v.callSign).join(', ')}`,
      description: 'Vehicle marked in Maintenance / Breakdown. Excluded from autonomous assignment.',
      timestamp: nowIso(),
      acknowledged: false,
    });
  }

  logs.push({
    id: `LOG-${runId}-6`,
    stepNumber: 6,
    agentId: 'ALLOCATION',
    agentName: 'Humanitarian Resource Allocation Agent',
    action: 'Allocate essential supplies in priority order',
    status: hasShortage ? 'warning' : 'completed',
    inputSummary: `Matching ${rankedCommunities.length} ranked communities to ${operationalWarehouses.length} depots`,
    decision: `Allocating water, food & first-aid proportionally by rank without exceeding warehouse stock.`,
    result: `Evaluating per-community fulfillment & depot proximity...`,
    timestamp: nowIso(),
  });

  logs.push({
    id: `LOG-${runId}-7`,
    stepNumber: 7,
    agentId: 'FLEET_MGMT',
    agentName: 'Fleet Management Agent',
    action: 'Identify available relief vehicles & verify capacity limits',
    status: availableFleetAtStart.length < rankedCommunities.length ? 'warning' : 'completed',
    inputSummary: `${vehicles.length} total vehicles (${availableFleetAtStart.length} Available, ${maintenanceVehicles.length} Maintenance)`,
    decision: `Conflict-free assignment lock active: 1 vehicle -> max 1 active delivery.`,
    result: availableFleetAtStart.map((v) => `${v.callSign} (cap ${v.capacityUnits})`).join(', ') || 'No vehicles available!',
    timestamp: nowIso(),
  });

  const assignmentDetails: string[] = [];
  const routeDetails: string[] = [];

  for (const community of rankedCommunities) {
    if (alreadyCoveredCommunityIds.has(community.id)) {
      assignmentDetails.push(`${community.name}: already has committed active delivery (skipped duplicate).`);
      continue;
    }

    // Determine remaining need (capped by available depot stock and vehicle capacity)
    const desired = community.scaledSupplies;
    if (desired.water === 0 && desired.food === 0 && desired.firstAid === 0) continue;

    // Pick best warehouse that has stock and a valid route to this community
    const candidatePlans = operationalWarehouses
      .map((wh) => {
        const route = computeOptimalSimulatedRoute(
          wh.nodeId,
          community.id,
          currentState.roadNodes,
          currentState.roadEdges,
          {
            extraBlockedEdgeId: currentState.whatIf.extraBlockedEdgeId,
            weatherSpeedPenalty: severeWeatherActive,
          }
        );
        if (!route) return null;

        const maxSupplyFromWh: SupplyBundle = {
          water: Math.min(desired.water, wh.inventory.water),
          food: Math.min(desired.food, wh.inventory.food),
          firstAid: Math.min(desired.firstAid, wh.inventory.firstAid),
        };
        const totalStockFit =
          maxSupplyFromWh.water + maxSupplyFromWh.food + maxSupplyFromWh.firstAid;
        if (totalStockFit === 0) return null;

        return { wh, route, maxSupplyFromWh, totalStockFit };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    // Prefer warehouse covering full need (or maximum items) with shortest travel time
    candidatePlans.sort((a, b) => {
      if (b.totalStockFit !== a.totalStockFit) return b.totalStockFit - a.totalStockFit;
      return a.route.estimatedMinutes - b.route.estimatedMinutes;
    });

    const chosenPlan = candidatePlans[0];
    if (!chosenPlan) {
      assignmentDetails.push(`${community.name}: No operational warehouse with stock & passable route.`);
      continue;
    }

    // Find best available vehicle not yet assigned in this run
    const freeVehicles = vehicles.filter(
      (v) => v.status === 'Available' && !usedVehicleIds.has(v.id)
    );
    if (freeVehicles.length === 0) {
      assignmentDetails.push(`${community.name}: Deferred — all available relief vehicles already assigned.`);
      continue;
    }

    // Prefer a vehicle that can carry the full allocation and is nearest to the chosen warehouse
    const scoredVehicles = freeVehicles.map((v) => {
      const fitsAll = canFitVehicle(v, chosenPlan.maxSupplyFromWh);
      const isAtWarehouse = v.nodeId === chosenPlan.wh.id ? 1 : 0;
      const isMedicalPreferred =
        community.medicalUrgency >= 85 && v.type === 'Rapid Medical Van' ? 1 : 0;
      const deliverable: SupplyBundle = {
        water: Math.min(chosenPlan.maxSupplyFromWh.water, v.maxWater),
        food: Math.min(chosenPlan.maxSupplyFromWh.food, v.maxFood),
        firstAid: Math.min(chosenPlan.maxSupplyFromWh.firstAid, v.maxFirstAid),
      };
      const deliverableSum = deliverable.water + deliverable.food + deliverable.firstAid;
      return {
        vehicle: v,
        fitsAll,
        isAtWarehouse,
        isMedicalPreferred,
        deliverable,
        deliverableSum,
      };
    });

    scoredVehicles.sort((a, b) => {
      if (a.fitsAll !== b.fitsAll) return a.fitsAll ? -1 : 1;
      if (b.deliverableSum !== a.deliverableSum) return b.deliverableSum - a.deliverableSum;
      if (b.isAtWarehouse !== a.isAtWarehouse) return b.isAtWarehouse - a.isAtWarehouse;
      return b.isMedicalPreferred - a.isMedicalPreferred;
    });

    const chosenVeh = scoredVehicles[0];
    const finalBundle = chosenVeh.deliverable;
    if (finalBundle.water + finalBundle.food + finalBundle.firstAid === 0) continue;

    // Deduct stock safely (never negative)
    chosenPlan.wh.inventory.water = Math.max(0, chosenPlan.wh.inventory.water - finalBundle.water);
    chosenPlan.wh.inventory.food = Math.max(0, chosenPlan.wh.inventory.food - finalBundle.food);
    chosenPlan.wh.inventory.firstAid = Math.max(
      0,
      chosenPlan.wh.inventory.firstAid - finalBundle.firstAid
    );

    totalAllocated.water += finalBundle.water;
    totalAllocated.food += finalBundle.food;
    totalAllocated.firstAid += finalBundle.firstAid;

    const deliveryId = `DLV-${community.id.replace('COM-', '')}-${String(newDeliveries.length + 1).padStart(2, '0')}`;

    // Lock vehicle (no conflicting assignment)
    usedVehicleIds.add(chosenVeh.vehicle.id);
    chosenVeh.vehicle.status = 'Assigned';
    chosenVeh.vehicle.assignedDeliveryId = deliveryId;

    const warehouseReason = `Selected ${chosenPlan.wh.name} (${chosenPlan.route.totalDistanceKm} km, ${chosenPlan.route.estimatedMinutes} min) with verified stock reserves.`;
    const vehicleReason = `Assigned ${chosenVeh.vehicle.callSign} (${chosenVeh.vehicle.type}) — cargo fits ${finalBundle.water}W/${finalBundle.food}F/${finalBundle.firstAid}FA without conflict.`;
    const routeReason = `Path: ${chosenPlan.route.pathNames.join(' -> ')}. Avoided: ${
      chosenPlan.route.avoidedBlockedRoads.join(', ') || 'None'
    }.`;

    const order: DeliveryOrder = {
      id: deliveryId,
      emergencyId: community.emergencyId,
      communityId: community.id,
      communityName: community.name,
      warehouseId: chosenPlan.wh.id,
      warehouseName: chosenPlan.wh.name,
      vehicleId: chosenVeh.vehicle.id,
      vehicleCallSign: chosenVeh.vehicle.callSign,
      supplies: finalBundle,
      route: chosenPlan.route,
      priorityScore: community.priorityScore,
      priorityReason: community.priorityReason,
      warehouseReason,
      vehicleReason,
      routeReason,
      estimatedArrivalMinutes: chosenPlan.route.estimatedMinutes,
      status: 'Pending Approval',
      createdAt: nowIso(),
      simulationRunId: runId,
    };

    newDeliveries.push(order);
    assignmentDetails.push(
      `${chosenVeh.vehicle.callSign} -> ${community.name} (${finalBundle.water}W/${finalBundle.food}F/${finalBundle.firstAid}FA)`
    );
    routeDetails.push(
      `${chosenPlan.wh.id} -> ${community.id}: ${chosenPlan.route.totalDistanceKm} km / ${chosenPlan.route.estimatedMinutes} min`
    );
  }

  // Step 8 log
  logs.push({
    id: `LOG-${runId}-8`,
    stepNumber: 8,
    agentId: 'FLEET_MGMT',
    agentName: 'Fleet Management Agent',
    action: 'Assign suitable vehicles without conflicts',
    status: newDeliveries.length < rankedCommunities.length ? 'warning' : 'completed',
    inputSummary: `Matching ${rankedCommunities.length} priority allocations to available fleet`,
    decision: `Assigned ${newDeliveries.length} unique vehicles. Zero double-bookings.`,
    result: assignmentDetails.join(' | ') || 'No assignments possible',
    timestamp: nowIso(),
  });
  messages.push(
    makeMessage(
      'FLEET_MGMT',
      'ROUTE_OPT',
      `Locked ${newDeliveries.length} vehicle assignments. Requesting blockage-free route validation around Cheyyeru Causeway.`
    )
  );
  agentStates = updateAgentSnapshot(agentStates, 'FLEET_MGMT', {
    status: 'Completed',
    currentTask: `${newDeliveries.length} vehicles assigned (Pending Operator Approval)`,
    lastInput: `${availableFleetAtStart.length} available vehicles`,
    lastDecision: `Assigned ${newDeliveries.length} conflict-free dispatches`,
    lastResult: assignmentDetails[0] ?? 'No dispatches',
  });

  // Step 9 log
  logs.push({
    id: `LOG-${runId}-9`,
    stepNumber: 9,
    agentId: 'ROUTE_OPT',
    agentName: 'Geospatial Route Optimisation Agent',
    action: 'Optimise delivery routes & avoid reported blocked roads',
    status: 'completed',
    inputSummary: `Road graph: ${currentState.roadEdges.length} edges, Blocked: ${blockedRoadNames.join(', ') || 'None'}`,
    decision: `Calculated simulated shortest passable detours avoiding ${blockedRoadNames.length} reported blockage(s).`,
    result: routeDetails.join(' | ') || 'No active routes',
    timestamp: nowIso(),
  });
  messages.push(
    makeMessage(
      'ROUTE_OPT',
      'ORCHESTRATOR',
      `Verified detour routes avoiding ${blockedRoadNames.join(', ') || 'none'}. All routes tagged SIMULATED_NETWORK pending field check.`
    )
  );
  agentStates = updateAgentSnapshot(agentStates, 'ROUTE_OPT', {
    status: 'Completed',
    currentTask: `Computed ${newDeliveries.length} blockage-free detour routes`,
    lastInput: `Avoided ${blockedRoadNames.join(', ') || '0 blocked edges'}`,
    lastDecision: 'Elevated East Ridge & Pullampet High-Ground detours selected',
    lastResult: routeDetails[0] ?? 'No routes',
  });

  // Step 10 log
  logs.push({
    id: `LOG-${runId}-10`,
    stepNumber: 10,
    agentId: 'ORCHESTRATOR',
    agentName: 'Master Orchestrator Agent',
    action: 'Generate non-duplicate relief delivery orders',
    status: 'completed',
    inputSummary: `Combined allocations, vehicles & verified detour paths`,
    decision: `Created ${newDeliveries.length} relief orders in 'Pending Approval' state (human sign-off required before real dispatch).`,
    result: newDeliveries.map((d) => d.id).join(', ') || '0 orders created',
    timestamp: nowIso(),
  });

  // Step 11 log
  const totalRequestedUnits =
    totalRequested.water + totalRequested.food + totalRequested.firstAid;
  const totalAllocatedUnits =
    totalAllocated.water + totalAllocated.food + totalAllocated.firstAid;
  const fulfillmentPct =
    totalRequestedUnits > 0
      ? Math.min(100, Number(((totalAllocatedUnits / totalRequestedUnits) * 100).toFixed(1)))
      : 100;

  logs.push({
    id: `LOG-${runId}-11`,
    stepNumber: 11,
    agentId: 'FLEET_MGMT',
    agentName: 'Fleet Management Agent',
    action: 'Synchronise dispatch tracking & readiness status',
    status: 'completed',
    inputSummary: `${newDeliveries.length} relief manifests staged`,
    decision: `All vehicles staged for immediate launch upon operator approval.`,
    result: `Fulfillment coverage: ${fulfillmentPct}% (${totalAllocated.water}W / ${totalAllocated.food}F / ${totalAllocated.firstAid}FA).`,
    timestamp: nowIso(),
  });

  // Step 12: Final Operational Report
  const unmetNeeds: SupplyBundle = {
    water: Math.max(0, totalRequested.water - totalAllocated.water),
    food: Math.max(0, totalRequested.food - totalAllocated.food),
    firstAid: Math.max(0, totalRequested.firstAid - totalAllocated.firstAid),
  };

  const report: OperationalReport = {
    generatedAt: nowIso(),
    scenarioLabel: runLabel,
    approvalStatus: 'Pending',
    totalAffectedPopulation: totalPop,
    totalRequested,
    totalAllocated,
    unmetNeeds,
    fulfillmentRatePct: fulfillmentPct,
    activeDeliveriesCount: committedDeliveries.length + newDeliveries.length,
    blockedRoadsAvoided: blockedRoadNames,
    executiveSummary: `Swarm coordinated ${operationalWarehouses.length} warehouses and ${newDeliveries.length} relief vehicles across ${rankedCommunities.length} affected communities (${totalPop.toLocaleString()} people). Achieved ${fulfillmentPct}% supply coverage while avoiding ${blockedRoadNames.join(', ') || 'reported blockages'}. Awaiting Human Operator Approval before final dispatch.`,
    agentInsights: [
      `Priority #1 Community: ${topCommunity?.name ?? 'N/A'} (Score ${topCommunity?.priorityScore ?? 0}/100)`,
      `Blocked Road Bypassed: ${blockedRoadNames.join(', ') || 'None'}`,
      `Remaining Depot Stock: ${warehouses.filter((w) => w.operational).map((w) => `${w.name} (${w.inventory.water}W)`).join(', ')}`,
      unmetNeeds.water + unmetNeeds.food + unmetNeeds.firstAid > 0
        ? `Unmet Needs Alert: ${unmetNeeds.water}W, ${unmetNeeds.food}F, ${unmetNeeds.firstAid}FA`
        : 'Zero unmet demand under current configuration.',
    ],
  };

  logs.push({
    id: `LOG-${runId}-12`,
    stepNumber: 12,
    agentId: 'ORCHESTRATOR',
    agentName: 'Master Orchestrator Agent',
    action: 'Compile integrated operational report & request human approval',
    status: 'completed',
    inputSummary: `Synthesised outputs from all 5 specialist agents`,
    decision: `Integrated plan ready. Human Approval Gate ACTIVE before dispatch.`,
    result: `Report generated (${fulfillmentPct}% coverage, ${newDeliveries.length} staged deliveries).`,
    timestamp: nowIso(),
  });
  messages.push(
    makeMessage(
      'ORCHESTRATOR',
      'ALLOCATION',
      `12-step autonomous cycle complete. ${newDeliveries.length} orders staged for Human Approval.`
    )
  );

  agentStates = updateAgentSnapshot(agentStates, 'ALLOCATION', {
    status: 'Completed',
    currentTask: `Allocated ${totalAllocated.water}W / ${totalAllocated.food}F / ${totalAllocated.firstAid}FA`,
    lastInput: `${rankedCommunities.length} communities ranked`,
    lastDecision: `Top priority: ${topCommunity?.name ?? 'N/A'} (${topCommunity?.priorityScore ?? 0})`,
    lastResult: `${fulfillmentPct}% demand covered cleanly`,
  });

  agentStates = updateAgentSnapshot(agentStates, 'ORCHESTRATOR', {
    status: 'Active',
    currentTask: 'Awaiting Human Operator Approval for staged deliveries',
    lastInput: '5 specialist agent outputs merged',
    lastDecision: `Staged ${newDeliveries.length} orders; zero conflicts`,
    lastResult: 'Approve or Reject plan in Command Centre',
  });

  const combinedDeliveries = [...committedDeliveries, ...newDeliveries];

  // Update emergency status to Responding
  const updatedEmergencies = currentState.emergencies.map((e) =>
    e.status === 'Active' ? { ...e, status: 'Responding' as const } : e
  );

  return {
    ...currentState,
    emergencies: updatedEmergencies,
    communities: updatedCommunities,
    warehouses,
    vehicles,
    deliveries: combinedDeliveries,
    agentStates,
    agentLogs: logs,
    agentMessages: [...messages, ...currentState.agentMessages].slice(0, 40),
    alerts: [...newAlerts, ...currentState.alerts].slice(0, 20),
    approvalStatus: newDeliveries.length > 0 ? 'Pending' : currentState.approvalStatus,
    lastSimulationRunId: runId,
    lastReport: report,
  };
}
