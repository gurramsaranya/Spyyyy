import { AppState } from '../types/jeevansetu';
import { getTotalAvailableInventory, rankCommunitiesByHumanitarianPriority, sumSupplies } from './priorityEngine';
import { computeOptimalSimulatedRoute } from './routingEngine';

/**
 * Grounded AI Emergency Assistant.
 * Uses ONLY real application state — never invents external live facts.
 */
export function answerOperatorQuery(rawQuery: string, state: AppState): string {
  const q = rawQuery.trim().toLowerCase();

  const ranked = rankCommunitiesByHumanitarianPriority(
    state.communities,
    state.whatIf.demandMultiplier || 1
  );
  const totalNeeded = sumSupplies(ranked.map((c) => c.scaledSupplies));
  const totalStock = getTotalAvailableInventory(state.warehouses);
  const availableVehicles = state.vehicles.filter((v) => v.status === 'Available');
  const blockedEdges = state.roadEdges.filter(
    (e) => e.blocked || e.id === state.whatIf.extraBlockedEdgeId
  );

  if (
    q.includes('immediate') ||
    q.includes('priority') ||
    q.includes('which area') ||
    q.includes('urgent')
  ) {
    const top = ranked[0];
    if (!top) return 'No active affected communities are currently logged in the system.';
    const runnerUp = ranked[1];
    return [
      `**Immediate Priority #1: ${top.name}** (Priority Score: **${top.priorityScore}/100**)`,
      `• **Why:** ${top.affectedPopulation} people affected, medical urgency **${top.medicalUrgency}/100**, vulnerability index **${top.vulnerabilityIndex}/100**, and isolated for **${top.isolationHours} hours**.`,
      `• **Immediate Needs:** ${top.scaledSupplies.water} water units, ${top.scaledSupplies.food} food packets, ${top.scaledSupplies.firstAid} first-aid kits.`,
      runnerUp
        ? `• **Priority #2:** ${runnerUp.name} (${runnerUp.priorityScore}/100 — ${runnerUp.affectedPopulation} residents, ${runnerUp.isolationHours}h isolated).`
        : '',
    ]
      .filter(Boolean)
      .join('\n');
  }

  if (q.includes('water') || q.includes('warehouse') || q.includes('stock') || q.includes('suppl')) {
    const whLines = state.warehouses.map((w) => {
      const status = w.operational ? 'Operational' : 'OFFLINE (What-If / Disabled)';
      return `• **${w.name}** [${status}]: **${w.inventory.water}** water, **${w.inventory.food}** food, **${w.inventory.firstAid}** first-aid kits (Supplier: ${w.supplierName})`;
    });
    const enoughWater = totalStock.water >= totalNeeded.water;
    const singleWhEnough = state.warehouses
      .filter((w) => w.operational)
      .filter((w) => w.inventory.water >= totalNeeded.water);

    return [
      `**Warehouse Water & Supply Audit (Live App State):**`,
      `• Total Operational Water: **${totalStock.water} units** vs Total Demand: **${totalNeeded.water} units** (${enoughWater ? 'Sufficient across combined network' : `SHORTAGE of ${totalNeeded.water - totalStock.water} units`}).`,
      singleWhEnough.length > 0
        ? `• Single warehouse with full water demand: ${singleWhEnough.map((w) => w.name).join(', ')}.`
        : `• No single warehouse holds all ${totalNeeded.water} water units alone — multi-warehouse coordination is required (Tirupati Central Hub holds the largest reserve: ${state.warehouses.find((w) => w.id === 'WH-TPT')?.inventory.water ?? 0} units).`,
      ...whLines,
    ].join('\n');
  }

  if (q.includes('vehicle') || q.includes('truck') || q.includes('fleet') || q.includes('available')) {
    const lines = state.vehicles.map(
      (v) =>
        `• **${v.callSign}** (${v.type}) — Status: **${v.status}** | Location: ${v.currentLocation} | Max Load: ${v.maxWater}W / ${v.maxFood}F / ${v.maxFirstAid}FA${
          v.assignedDeliveryId ? ` | Delivery: ${v.assignedDeliveryId}` : ''
        }`
    );
    return [
      `**Fleet Readiness Report (${availableVehicles.length}/${state.vehicles.length} Available):**`,
      ...lines,
    ].join('\n');
  }

  if (q.includes('block') || q.includes('road') || q.includes('route') || q.includes('detour')) {
    const sampleRoute = computeOptimalSimulatedRoute(
      'WH-KDP',
      'COM-CHY',
      state.roadNodes,
      state.roadEdges,
      {
        extraBlockedEdgeId: state.whatIf.extraBlockedEdgeId,
        weatherSpeedPenalty: state.whatIf.severeWeatherPenalty,
      }
    );
    return [
      `**Blocked Road & Rerouting Analysis (Simulated Road Network):**`,
      blockedEdges.length > 0
        ? blockedEdges
            .map(
              (b) =>
                `• **Blocked:** ${b.roadName} — *${b.blockReason ?? 'Reported impassable'}*`
            )
            .join('\n')
        : '• No roads are currently flagged as blocked.',
      sampleRoute
        ? `• **Active Detour (Kadapa Depot -> Cheyyeru Colony):** ${sampleRoute.pathNames.join(' -> ')} (**${sampleRoute.totalDistanceKm} km**, ~**${sampleRoute.estimatedMinutes} min**).`
        : '• Warning: No passable detour found between Kadapa Depot and Cheyyeru Colony under current blockages!',
      `• *Safety Note:* Simulated detour results require on-ground verification before dispatch.`,
    ].join('\n');
  }

  if (q.includes('distribut') || q.includes('how should') || q.includes('allocat')) {
    const lines = ranked.map(
      (c) =>
        `• **#${c.priorityRank} ${c.name}** (Score ${c.priorityScore}/100): Allocate **${c.scaledSupplies.water}W / ${c.scaledSupplies.food}F / ${c.scaledSupplies.firstAid}FA** — *${c.priorityReason}*`
    );
    return [
      `**Recommended People-First Distribution Plan:**`,
      ...lines,
      state.deliveries.length > 0
        ? `\n• **Staged/Active Orders:** ${state.deliveries.length} deliveries currently tracked (Approval Status: **${state.approvalStatus}**).`
        : `\n• Click **"INITIATE AUTONOMOUS EMERGENCY RESPONSE"** in the Command Centre to lock vehicles & generate non-duplicate relief orders.`,
    ].join('\n');
  }

  if (q.includes('summary') || q.includes('report') || q.includes('status')) {
    const completed = state.deliveries.filter((d) => d.status === 'Delivered').length;
    const inTransit = state.deliveries.filter((d) => d.status === 'In Transit').length;
    const pending = state.deliveries.filter(
      (d) => d.status === 'Pending Approval' || d.status === 'Approved'
    ).length;

    return [
      `**JEEVANSETU AI — Live Operational Summary:**`,
      `• **Active Emergencies:** ${state.emergencies.length} | **Affected Population:** ${state.emergencies.reduce((a, b) => a + b.affectedPopulation, 0).toLocaleString()}`,
      `• **Weather (${state.weather.source}):** ${state.weather.condition}, ${state.weather.temperatureC}°C, ${state.weather.precipitationMm} mm precip, Flood Risk: **${state.weather.floodRisk}**`,
      `• **Remaining Depot Stock:** ${totalStock.water} water, ${totalStock.food} food, ${totalStock.firstAid} first-aid kits across ${state.warehouses.filter((w) => w.operational).length} operational warehouses`,
      `• **Fleet:** ${availableVehicles.length} available, ${state.vehicles.filter((v) => v.status === 'Maintenance').length} in maintenance`,
      `• **Deliveries:** ${state.deliveries.length} total (${pending} pending/approved, ${inTransit} in transit, ${completed} delivered) | **Approval Gate:** ${state.approvalStatus}`,
      `• **Reported Blocked Roads:** ${blockedEdges.map((b) => b.roadName).join(', ') || 'None'}`,
    ].join('\n');
  }

  return [
    `I am grounded strictly in your live JEEVANSETU AI operational state. Here is a quick snapshot:`,
    `• **Top Priority Zone:** ${ranked[0]?.name ?? 'N/A'} (${ranked[0]?.priorityScore ?? 0}/100)`,
    `• **Available Stock:** ${totalStock.water} water, ${totalStock.food} food, ${totalStock.firstAid} first-aid kits`,
    `• **Available Vehicles:** ${availableVehicles.length}/${state.vehicles.length}`,
    `• **Blocked Roads Avoided:** ${blockedEdges.map((b) => b.roadName).join(', ') || 'None'}`,
    `\nTry asking: *"Which area needs immediate assistance?"*, *"Which warehouse has enough water?"*, *"Which vehicle is available?"*, *"What happens if a road is blocked?"*, or *"Generate an emergency response summary."*`,
  ].join('\n');
}
