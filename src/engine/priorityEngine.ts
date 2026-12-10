import { AffectedCommunity, SupplyBundle, Warehouse } from '../types/jeevansetu';

export interface PrioritizedCommunity extends AffectedCommunity {
  scaledSupplies: SupplyBundle;
  priorityScore: number;
  priorityRank: number;
  priorityReason: string;
  scoreBreakdown: {
    populationScore: number;
    medicalScore: number;
    shortageScore: number;
    vulnerabilityScore: number;
    isolationScore: number;
  };
}

/**
 * AGENT 5: HUMANITARIAN RESOURCE ALLOCATION AGENT — People First Priority Engine
 * Transparent weighted scoring across 5 humanitarian dimensions:
 *  - Affected Population (25%)
 *  - Medical Urgency (25%)
 *  - Supply Demand Intensity (20%)
 *  - Community Vulnerability (15%)
 *  - Isolation & Delivery Delay Hours (15%)
 */
export function rankCommunitiesByHumanitarianPriority(
  communities: AffectedCommunity[],
  demandMultiplier = 1.0
): PrioritizedCommunity[] {
  const maxPop = Math.max(...communities.map((c) => c.affectedPopulation), 1);

  const scaledList = communities.map((c) => {
    const scaledSupplies: SupplyBundle = {
      water: Math.round(c.requiredSupplies.water * demandMultiplier),
      food: Math.round(c.requiredSupplies.food * demandMultiplier),
      firstAid: Math.round(c.requiredSupplies.firstAid * demandMultiplier),
    };
    const needWeight = scaledSupplies.water + scaledSupplies.food + scaledSupplies.firstAid * 4;
    return { community: c, scaledSupplies, needWeight };
  });

  const maxNeed = Math.max(...scaledList.map((item) => item.needWeight), 1);

  const scored = scaledList.map(({ community, scaledSupplies, needWeight }) => {
    const populationScore = Number(((community.affectedPopulation / maxPop) * 100).toFixed(1));
    const medicalScore = Number(Math.min(100, community.medicalUrgency).toFixed(1));
    const shortageScore = Number(((needWeight / maxNeed) * 100).toFixed(1));
    const vulnerabilityScore = Number(Math.min(100, community.vulnerabilityIndex).toFixed(1));
    const isolationScore = Number(Math.min(100, (community.isolationHours / 16) * 100).toFixed(1));

    const priorityScore = Number(
      (
        populationScore * 0.25 +
        medicalScore * 0.25 +
        shortageScore * 0.2 +
        vulnerabilityScore * 0.15 +
        isolationScore * 0.15
      ).toFixed(1)
    );

    const priorityReason = `Population ${community.affectedPopulation}, Medical Urgency ${medicalScore}/100, Isolation ${community.isolationHours}h, Vulnerability ${vulnerabilityScore}/100 -> Weighted Score ${priorityScore}/100`;

    return {
      ...community,
      scaledSupplies,
      priorityScore,
      priorityRank: 0,
      priorityReason,
      scoreBreakdown: {
        populationScore,
        medicalScore,
        shortageScore,
        vulnerabilityScore,
        isolationScore,
      },
    };
  });

  scored.sort((a, b) => b.priorityScore - a.priorityScore);
  return scored.map((item, idx) => ({
    ...item,
    priorityRank: idx + 1,
    priorityReason: `Priority #${idx + 1} (${item.priorityScore}/100): ${item.affectedPopulation} residents, medical urgency ${item.medicalUrgency}/100, isolated ${item.isolationHours}h, vulnerability ${item.vulnerabilityIndex}/100.`,
  }));
}

export function sumSupplies(bundles: SupplyBundle[]): SupplyBundle {
  return bundles.reduce(
    (acc, b) => ({
      water: acc.water + b.water,
      food: acc.food + b.food,
      firstAid: acc.firstAid + b.firstAid,
    }),
    { water: 0, food: 0, firstAid: 0 }
  );
}

export function getTotalAvailableInventory(warehouses: Warehouse[]): SupplyBundle {
  return sumSupplies(
    warehouses.filter((w) => w.operational).map((w) => w.inventory)
  );
}
