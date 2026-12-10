import { AppState, OperationalReport } from '../types/jeevansetu';

export function buildMarkdownReport(state: AppState): string {
  const report: OperationalReport | null = state.lastReport;
  const lines: string[] = [
    '# JEEVANSETU AI — EMERGENCY RESPONSE OPERATIONAL REPORT',
    `Generated: ${new Date().toLocaleString('en-IN')}`,
    `Data Notice: Demonstration scenario uses clearly labelled SIMULATED DATA (Weather: ${state.weather.source})`,
    '',
    '## 1. Situation Overview',
    ...state.emergencies.map(
      (e) =>
        `- **${e.title}** (${e.type}) | Location: ${e.location} | Severity: **${e.severity}** | Affected Population: **${e.affectedPopulation.toLocaleString()}** | Status: ${e.status}`
    ),
    `- Weather: ${state.weather.condition}, ${state.weather.temperatureC}°C, Precipitation ${state.weather.precipitationMm} mm, Wind ${state.weather.windSpeedKmh} km/h (Flood Risk: ${state.weather.floodRisk})`,
    '',
    '## 2. People First Priority Ranking (Explainable AI)',
    ...state.communities
      .slice()
      .sort((a, b) => (a.priorityRank ?? 99) - (b.priorityRank ?? 99))
      .map(
        (c) =>
          `- **#${c.priorityRank ?? '-'} ${c.name}** — Score: ${c.priorityScore ?? 'N/A'}/100 | Pop: ${c.affectedPopulation} | Needs: ${c.requiredSupplies.water}W / ${c.requiredSupplies.food}F / ${c.requiredSupplies.firstAid}FA | Reason: ${c.priorityReason ?? 'Pending simulation'}`
      ),
    '',
    '## 3. Warehouse Inventory Status',
    ...state.warehouses.map(
      (w) =>
        `- **${w.name}** (${w.operational ? 'Operational' : 'OFFLINE'}): Remaining ${w.inventory.water} Water, ${w.inventory.food} Food, ${w.inventory.firstAid} First-Aid Kits`
    ),
    '',
    '## 4. Fleet & Delivery Coordination',
    `- Human Approval Gate: **${state.approvalStatus}**`,
    ...state.deliveries.map(
      (d) =>
        `- **${d.id}** -> ${d.communityName} | From: ${d.warehouseName} | Vehicle: ${d.vehicleCallSign} | Cargo: ${d.supplies.water}W/${d.supplies.food}F/${d.supplies.firstAid}FA | Route: ${d.route.pathNames.join(' -> ')} (${d.route.totalDistanceKm} km, ${d.estimatedArrivalMinutes} min) | Status: **${d.status}**`
    ),
    '',
    '## 5. Reported Road Blockages Avoided',
    ...state.roadEdges
      .filter((e) => e.blocked || e.id === state.whatIf.extraBlockedEdgeId)
      .map((e) => `- **${e.roadName}**: ${e.blockReason ?? 'Reported Blocked'}`),
    '',
    '## 6. Executive Summary',
    report?.executiveSummary ?? 'Run the Autonomous Emergency Response to compile full metrics.',
    '',
    '> *Note: Simulated routes and vehicle positions require field verification prior to real-world dispatch.*',
  ];

  return lines.join('\n');
}

export function downloadTextFile(filename: string, content: string, mime = 'text/markdown') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
