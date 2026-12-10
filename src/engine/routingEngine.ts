import { Coordinates, RoadEdge, RoadNode, RouteResult } from '../types/jeevansetu';

interface GraphNeighbor {
  to: string;
  edge: RoadEdge;
}

/**
 * Computes shortest passable route between two road network nodes using Dijkstra.
 * Strictly avoids any edge marked blocked === true (or extraBlockedEdgeId).
 */
export function computeOptimalSimulatedRoute(
  startNodeId: string,
  endNodeId: string,
  nodes: RoadNode[],
  edges: RoadEdge[],
  options?: {
    extraBlockedEdgeId?: string | null;
    weatherSpeedPenalty?: boolean;
  }
): RouteResult | null {
  const nodeMap = new Map<string, RoadNode>(nodes.map((n) => [n.id, n]));
  if (!nodeMap.has(startNodeId) || !nodeMap.has(endNodeId)) {
    return null;
  }

  const adj = new Map<string, GraphNeighbor[]>();
  nodes.forEach((n) => adj.set(n.id, []));

  const blockedEdges: RoadEdge[] = [];
  for (const edge of edges) {
    const isBlocked = edge.blocked || edge.id === options?.extraBlockedEdgeId;
    if (isBlocked) {
      blockedEdges.push(edge);
      continue;
    }
    adj.get(edge.from)?.push({ to: edge.to, edge });
    adj.get(edge.to)?.push({ to: edge.from, edge });
  }

  const dist = new Map<string, number>();
  const minutes = new Map<string, number>();
  const prevNode = new Map<string, string | null>();
  const prevEdge = new Map<string, RoadEdge | null>();
  const unvisited = new Set<string>(nodes.map((n) => n.id));

  nodes.forEach((n) => {
    dist.set(n.id, n.id === startNodeId ? 0 : Infinity);
    minutes.set(n.id, n.id === startNodeId ? 0 : Infinity);
    prevNode.set(n.id, null);
    prevEdge.set(n.id, null);
  });

  const penaltyFactor = options?.weatherSpeedPenalty ? 1.35 : 1.0;

  while (unvisited.size > 0) {
    let current: string | null = null;
    let bestTime = Infinity;

    for (const id of unvisited) {
      const t = minutes.get(id) ?? Infinity;
      if (t < bestTime) {
        bestTime = t;
        current = id;
      }
    }

    if (!current || bestTime === Infinity || current === endNodeId) {
      break;
    }

    unvisited.delete(current);

    for (const neighbor of adj.get(current) ?? []) {
      if (!unvisited.has(neighbor.to)) continue;
      const edgeTime = neighbor.edge.baseMinutes * penaltyFactor;
      const altTime = bestTime + edgeTime;
      if (altTime < (minutes.get(neighbor.to) ?? Infinity)) {
        minutes.set(neighbor.to, altTime);
        dist.set(neighbor.to, (dist.get(current) ?? 0) + neighbor.edge.distanceKm);
        prevNode.set(neighbor.to, current);
        prevEdge.set(neighbor.to, neighbor.edge);
      }
    }
  }

  if ((minutes.get(endNodeId) ?? Infinity) === Infinity) {
    return null;
  }

  const pathNodeIds: string[] = [];
  let cursor: string | null = endNodeId;
  while (cursor) {
    pathNodeIds.unshift(cursor);
    cursor = prevNode.get(cursor) ?? null;
  }

  const pathNames = pathNodeIds.map((id) => nodeMap.get(id)?.name ?? id);
  const pathCoordinates: Coordinates[] = pathNodeIds
    .map((id) => nodeMap.get(id)?.coordinates)
    .filter((c): c is Coordinates => Boolean(c));

  const avoidedBlockedRoads = blockedEdges.map(
    (e) => `${e.roadName}${e.blockReason ? ` (${e.blockReason})` : ''}`
  );

  return {
    pathNodeIds,
    pathNames,
    pathCoordinates,
    totalDistanceKm: Number((dist.get(endNodeId) ?? 0).toFixed(1)),
    estimatedMinutes: Math.round(minutes.get(endNodeId) ?? 0),
    avoidedBlockedRoads,
    sourceMode: 'SIMULATED_NETWORK',
    safetyDisclaimer:
      'SIMULATED ROUTE RESULT — Computed on regional road network avoiding reported blockages. Field verification required before dispatch.',
  };
}

/**
 * Optional OSRM live road geometry check for reference comparison.
 * Never overrides blocked-road avoidance without operator verification.
 */
export async function fetchOsrmReferenceDuration(
  from: Coordinates,
  to: Coordinates
): Promise<{ distanceKm: number; durationMinutes: number } | null> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3000);
    const url = `https://router.project-osrm.org/route/v1/driving/${from.lng},${from.lat};${to.lng},${to.lat}?overview=false`;
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) return null;
    const json = await res.json();
    const route = json?.routes?.[0];
    if (!route) return null;
    return {
      distanceKm: Number((route.distance / 1000).toFixed(1)),
      durationMinutes: Math.round(route.duration / 60),
    };
  } catch {
    return null;
  }
}
