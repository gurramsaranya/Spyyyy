export type SeverityLevel = 'Critical' | 'High' | 'Moderate' | 'Low';
export type EmergencyStatus = 'Active' | 'Responding' | 'Stabilised' | 'Resolved';
export type VehicleStatus = 'Available' | 'Assigned' | 'In Transit' | 'Delivered' | 'Maintenance';
export type DeliveryStatus = 'Pending Approval' | 'Approved' | 'In Transit' | 'Delivered' | 'Cancelled';
export type ApprovalStatus = 'None' | 'Pending' | 'Approved' | 'Rejected';

export type SupplyType = 'water' | 'food' | 'firstAid';

export interface SupplyBundle {
  water: number;    // Drinking water units (litres/packs)
  food: number;     // Food packets
  firstAid: number; // First-aid kits
}

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface EmergencyReport {
  id: string;
  title: string;
  type: 'Flood' | 'Cyclone' | 'Landslide' | 'Supply Disruption' | 'Medical Crisis';
  location: string;
  district: string;
  coordinates: Coordinates;
  severity: SeverityLevel;
  affectedPopulation: number;
  requiredSupplies: SupplyBundle;
  status: EmergencyStatus;
  reportedAt: string;
  weatherSummary: string;
  dataTag: 'SIMULATED DATA' | 'LIVE / OPERATOR REPORT';
}

export interface AffectedCommunity {
  id: string;
  emergencyId: string;
  name: string;
  coordinates: Coordinates;
  affectedPopulation: number;
  medicalUrgency: number;    // 0-100
  vulnerabilityIndex: number; // 0-100 (elderly, infants, low-lying flood zone)
  isolationHours: number;     // hours cut off
  requiredSupplies: SupplyBundle;
  priorityScore?: number;
  priorityRank?: number;
  priorityReason?: string;
  scoreBreakdown?: {
    populationScore: number;
    medicalScore: number;
    shortageScore: number;
    vulnerabilityScore: number;
    isolationScore: number;
  };
  dataTag: 'SIMULATED DATA' | 'OPERATOR INPUT';
}

export interface Warehouse {
  id: string;
  name: string;
  location: string;
  supplierName: string;
  supplierContact: string;
  coordinates: Coordinates;
  nodeId: string;
  inventory: SupplyBundle;
  initialInventory: SupplyBundle;
  operational: boolean;
  dataTag: 'SIMULATED DATA' | 'LIVE INVENTORY';
}

export interface ReliefVehicle {
  id: string;
  callSign: string;
  type: 'Heavy Relief Truck' | '4x4 Flood Utility Van' | 'Rapid Medical Van';
  capacityUnits: number; // Total combined cargo capacity score
  maxWater: number;
  maxFood: number;
  maxFirstAid: number;
  currentLocation: string;
  nodeId: string;
  coordinates: Coordinates;
  status: VehicleStatus;
  assignedDeliveryId: string | null;
  driverName: string;
  dataTag: 'SIMULATED POSITION';
}

export interface RoadNode {
  id: string;
  name: string;
  coordinates: Coordinates;
}

export interface RoadEdge {
  id: string;
  from: string;
  to: string;
  distanceKm: number;
  baseMinutes: number;
  roadName: string;
  blocked: boolean;
  blockReason?: string;
  statusTag: 'REPORTED BLOCKED' | 'SIMULATED CLEAR' | 'VERIFIED DETOUR';
}

export interface RouteResult {
  pathNodeIds: string[];
  pathNames: string[];
  pathCoordinates: Coordinates[];
  totalDistanceKm: number;
  estimatedMinutes: number;
  avoidedBlockedRoads: string[];
  sourceMode: 'OSRM_LIVE' | 'SIMULATED_NETWORK';
  safetyDisclaimer: string;
}

export interface DeliveryOrder {
  id: string;
  emergencyId: string;
  communityId: string;
  communityName: string;
  warehouseId: string;
  warehouseName: string;
  vehicleId: string;
  vehicleCallSign: string;
  supplies: SupplyBundle;
  route: RouteResult;
  priorityScore: number;
  priorityReason: string;
  warehouseReason: string;
  vehicleReason: string;
  routeReason: string;
  estimatedArrivalMinutes: number;
  status: DeliveryStatus;
  createdAt: string;
  simulationRunId?: string;
}

export type AgentId =
  | 'DISASTER_INTEL'
  | 'SUPPLY_INTEL'
  | 'ROUTE_OPT'
  | 'FLEET_MGMT'
  | 'ALLOCATION'
  | 'ORCHESTRATOR';

export interface AgentLogEntry {
  id: string;
  stepNumber: number;
  agentId: AgentId;
  agentName: string;
  action: string;
  status: 'completed' | 'warning' | 'blocked' | 'running';
  inputSummary: string;
  decision: string;
  result: string;
  timestamp: string;
}

export interface AgentMessage {
  id: string;
  from: AgentId;
  to: AgentId;
  message: string;
  timestamp: string;
}

export interface AgentStateSnapshot {
  id: AgentId;
  name: string;
  role: string;
  status: 'Idle' | 'Active' | 'Completed' | 'Alert';
  currentTask: string;
  lastInput: string;
  lastDecision: string;
  lastResult: string;
}

export interface SystemAlert {
  id: string;
  category: 'Critical' | 'Shortage' | 'Road Blockage' | 'Vehicle Failure' | 'Info';
  title: string;
  description: string;
  timestamp: string;
  acknowledged: boolean;
}

export interface WeatherSnapshot {
  location: string;
  temperatureC: number;
  precipitationMm: number;
  windSpeedKmh: number;
  condition: string;
  floodRisk: 'Severe' | 'Elevated' | 'Moderate' | 'Low';
  source: 'LIVE OPEN-METEO API' | 'SIMULATED WEATHER FALLBACK';
  fetchedAt: string;
}

export interface WhatIfScenarioConfig {
  disableWarehouseId: string | null;
  extraBlockedEdgeId: string | null;
  brokenVehicleId: string | null;
  demandMultiplier: number; // e.g. 1.0 normal, 1.4 surge
  severeWeatherPenalty: boolean;
}

export interface OperationalReport {
  generatedAt: string;
  scenarioLabel: string;
  approvalStatus: ApprovalStatus;
  totalAffectedPopulation: number;
  totalRequested: SupplyBundle;
  totalAllocated: SupplyBundle;
  unmetNeeds: SupplyBundle;
  fulfillmentRatePct: number;
  activeDeliveriesCount: number;
  blockedRoadsAvoided: string[];
  executiveSummary: string;
  agentInsights: string[];
}

export interface AppState {
  emergencies: EmergencyReport[];
  communities: AffectedCommunity[];
  warehouses: Warehouse[];
  vehicles: ReliefVehicle[];
  roadNodes: RoadNode[];
  roadEdges: RoadEdge[];
  deliveries: DeliveryOrder[];
  agentStates: AgentStateSnapshot[];
  agentLogs: AgentLogEntry[];
  agentMessages: AgentMessage[];
  alerts: SystemAlert[];
  weather: WeatherSnapshot;
  approvalStatus: ApprovalStatus;
  lastSimulationRunId: string | null;
  lastReport: OperationalReport | null;
  whatIf: WhatIfScenarioConfig;
}
