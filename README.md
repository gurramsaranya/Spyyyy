# JEEVANSETU AI
### Autonomous Emergency Response & Supply Chain Logistics Swarm
**"When Disaster Strikes, Every Second Counts."**  
*Built for PromptWars × NIAT Annamacharya Hackathon*

> **CONNECT HELP. OPTIMISE RELIEF. SAVE TIME. SUPPORT LIVES.**

---

## Overview

JEEVANSETU AI is an intelligent multi-agent emergency response and humanitarian logistics command platform designed for flood and disaster relief coordination. It demonstrates six specialised collaborative AI agents working together across a **12-step autonomous workflow** using a clearly labelled **SIMULATED DATA** flood scenario in **Rajampet, Andhra Pradesh** (2,500 affected people, 5 community clusters, 3 regional warehouses, 5 relief vehicles, and 1 reported blocked road).

## Six Collaborative AI Agents

1. **Disaster Intelligence Agent** (`src/engine/weatherService.ts`, `swarmOrchestrator.ts`) — Analyses emergency reports, monitors Open-Meteo weather telemetry (with simulated fallback), identifies affected areas, and aggregates survival needs.
2. **Supply Intelligence Agent** — Tracks regional suppliers and 3 warehouse inventories (Kadapa, Tirupati, Rayachoti), flags deficits, and enforces a strict non-negative stock lock.
3. **Geospatial Route Optimisation Agent** (`src/engine/routingEngine.ts`) — Runs shortest-path Dijkstra routing across the regional road network, strictly avoiding reported blocked corridors (Cheyyeru River Causeway / NH-716 Bridge) and clearly distinguishing simulated routes from field-verified routes.
4. **Fleet Management Agent** — Tracks 5 relief vehicles (`Available`, `Assigned`, `In Transit`, `Delivered`, `Maintenance`), checks cargo capacity limits, and prevents conflicting assignments.
5. **Humanitarian Resource Allocation Agent** (`src/engine/priorityEngine.ts`) — **People First Priority Engine** using transparent weighted scoring across Affected Population (25%), Medical Urgency (25%), Supply Shortage (20%), Vulnerability Index (15%), and Isolation Hours (15%).
6. **Master Orchestrator Agent** (`src/engine/swarmOrchestrator.ts`) — Coordinates all 5 specialist agents across the 12-step workflow, prevents duplicate relief orders, logs inter-agent messages, requires **Human Operator Approval** before real-world dispatch, and generates an integrated operational report.

## Running the Application

```bash
# Install dependencies
npm install

# Run Frontend (Vite on http://localhost:3000)
npm run dev

# Or run Full-Stack (Express API on :4000 + Vite on :3000)
npm run dev:full

# Typecheck & Production Build
npm run build
```

## Key Features Implemented

- **Landing Page (`/`)**: Hero banner, platform KPIs, How It Works, 6 AI Agents overview, Humanitarian Mission.
- **Command Centre Dashboard (`/dashboard`)**: One-Click **"INITIATE AUTONOMOUS EMERGENCY RESPONSE"**, 12-step live execution feed, Human Approval Gate (Approve / Reject), People First Priority breakdown, Critical Alerts, and **RESET SIMULATION**.
- **Emergency Intelligence (`/emergencies`)**: Create new emergency reports, live Open-Meteo weather integration with simulated fallback, status management.
- **Live Operations Map (`/map`)**: Interactive Leaflet + OpenStreetMap map with Warehouses, Priority Communities, Simulated Vehicle Positions, Reported Blocked Roads, and Optimised Detour Routes + Road Blockage toggles.
- **Supply Chain Management (`/supplies`)**: Warehouse stock monitoring, supplier details, inline inventory updates, shortage alerts.
- **Fleet Management (`/fleet`)**: Vehicle roster, cargo capacities, simulated positions, conflict-free status controls.
- **AI Agent Network (`/agents`)**: Visual collaboration pipeline, live agent state cards, and agent-to-agent communication log.
- **Delivery Management (`/deliveries`)**: Explainable AI dispatch reasoning, manual order creation (with stock & conflict guards), status progression (`Pending Approval` → `Approved` → `In Transit` → `Delivered`).
- **AI Emergency Assistant (`/assistant`)**: Grounded operator chat interface answering questions strictly from live application state.
- **Analytics, What-If Simulator & Reports (`/analytics`)**: Interactive What-If stress simulator (warehouse offline, extra blocked road, vehicle breakdown, demand surge, severe weather), Recharts visualizations, and downloadable Markdown operational report.
