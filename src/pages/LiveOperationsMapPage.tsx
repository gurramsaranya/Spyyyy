import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { AlertTriangle, Layers, Map as MapIcon, Navigation, ShieldAlert } from 'lucide-react';
import { useSwarm } from '../context/SwarmContext';
import { RAJAMPET_COORDS } from '../data/rajampetScenario';

function makeMarkerIcon(color: string, label: string, pulse = false) {
  return L.divIcon({
    className: 'custom-jeevansetu-marker',
    html: `<div style="display:flex;flex-direction:column;align-items:center;transform:translate(-50%,-50%);">
      <div style="width:28px;height:28px;border-radius:9999px;background:${color};border:2px solid #fff;box-shadow:0 4px 12px rgba(0,0,0,0.6);display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;font-size:11px;${pulse ? 'animation:pulseRing 2s infinite;' : ''}">${label}</div>
    </div>`,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
  });
}

export const LiveOperationsMapPage: React.FC = () => {
  const { state, toggleRoadBlock, runSimulation } = useSwarm();
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);

  const [showNetwork, setShowNetwork] = useState(true);
  const [showRoutes, setShowRoutes] = useState(true);
  const [showVehicles, setShowVehicles] = useState(true);

  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;
    const map = L.map(mapContainerRef.current, {
      center: [RAJAMPET_COORDS.lat, RAJAMPET_COORDS.lng],
      zoom: 10,
      zoomControl: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors | JEEVANSETU AI Simulated Operations',
      maxZoom: 18,
    }).addTo(map);

    const group = L.layerGroup().addTo(map);
    mapInstanceRef.current = map;
    layerGroupRef.current = group;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      layerGroupRef.current = null;
    };
  }, []);

  useEffect(() => {
    const group = layerGroupRef.current;
    if (!group) return;
    group.clearLayers();

    const nodeMap = new Map(state.roadNodes.map((n) => [n.id, n]));

    // Road Network & Reported Blocked Roads
    if (showNetwork) {
      state.roadEdges.forEach((edge) => {
        const from = nodeMap.get(edge.from);
        const to = nodeMap.get(edge.to);
        if (!from || !to) return;

        const isBlocked = edge.blocked || edge.id === state.whatIf.extraBlockedEdgeId;
        const line = L.polyline(
          [
            [from.coordinates.lat, from.coordinates.lng],
            [to.coordinates.lat, to.coordinates.lng],
          ],
          {
            color: isBlocked ? '#EF4444' : '#334155',
            weight: isBlocked ? 5 : 2.5,
            dashArray: isBlocked ? '8 8' : undefined,
            opacity: isBlocked ? 0.95 : 0.65,
          }
        );

        line.bindPopup(
          `<div style="font-size:12px;">
            <strong>${edge.roadName}</strong><br/>
            Status: <span style="color:${isBlocked ? '#f87171' : '#38bdf8'};font-weight:bold;">${
            isBlocked ? 'REPORTED BLOCKED' : edge.statusTag
          }</span><br/>
            Distance: ${edge.distanceKm} km (~${edge.baseMinutes} min)
            ${edge.blockReason ? `<br/>Reason: ${edge.blockReason}` : ''}
          </div>`
        );
        line.addTo(group);

        if (isBlocked) {
          const midLat = (from.coordinates.lat + to.coordinates.lat) / 2;
          const midLng = (from.coordinates.lng + to.coordinates.lng) / 2;
          L.marker([midLat, midLng], { icon: makeMarkerIcon('#DC2626', 'X', true) })
            .bindPopup(
              `<strong>REPORTED BLOCKED ROAD</strong><br/>${edge.roadName}<br/>${edge.blockReason ?? 'Impassable'}`
            )
            .addTo(group);
        }
      });
    }

    // Active / Optimised Delivery Routes
    if (showRoutes) {
      const routeColors = ['#0EA5E9', '#10B981', '#A855F7', '#F59E0B', '#EC4899'];
      state.deliveries
        .filter((d) => d.status !== 'Cancelled')
        .forEach((deliv, idx) => {
          const pts = deliv.route.pathCoordinates.map((c) => [c.lat, c.lng] as [number, number]);
          if (pts.length < 2) return;
          const color = routeColors[idx % routeColors.length];
          L.polyline(pts, {
            color,
            weight: 4.5,
            opacity: 0.9,
          })
            .bindPopup(
              `<div style="font-size:12px;">
                <strong>${deliv.id} → ${deliv.communityName}</strong><br/>
                From: ${deliv.warehouseName}<br/>
                Vehicle: ${deliv.vehicleCallSign}<br/>
                Route: ${deliv.route.pathNames.join(' → ')}<br/>
                Distance: ${deliv.route.totalDistanceKm} km (${deliv.estimatedArrivalMinutes} min)<br/>
                <em>${deliv.route.safetyDisclaimer}</em>
              </div>`
            )
            .addTo(group);
        });
    }

    // Warehouses
    state.warehouses.forEach((wh) => {
      L.marker([wh.coordinates.lat, wh.coordinates.lng], {
        icon: makeMarkerIcon(wh.operational ? '#2563EB' : '#475569', 'W'),
      })
        .bindPopup(
          `<div style="font-size:12px;">
            <strong>${wh.name}</strong> (${wh.operational ? 'Operational' : 'OFFLINE'})<br/>
            Supplier: ${wh.supplierName}<br/>
            Water: <b>${wh.inventory.water}</b> | Food: <b>${wh.inventory.food}</b> | Kits: <b>${wh.inventory.firstAid}</b><br/>
            <span style="color:#fbbf24;">${wh.dataTag}</span>
          </div>`
        )
        .addTo(group);
    });

    // Affected Communities
    state.communities.forEach((com) => {
      L.marker([com.coordinates.lat, com.coordinates.lng], {
        icon: makeMarkerIcon('#EA580C', com.priorityRank ? `#${com.priorityRank}` : '!', true),
      })
        .bindPopup(
          `<div style="font-size:12px;">
            <strong>${com.name}</strong><br/>
            Population: <b>${com.affectedPopulation}</b><br/>
            Needs: ${com.requiredSupplies.water}W / ${com.requiredSupplies.food}F / ${com.requiredSupplies.firstAid}FA<br/>
            ${com.priorityScore ? `Priority Score: <b>${com.priorityScore}/100</b><br/>` : ''}
            <span style="color:#fbbf24;">${com.dataTag}</span>
          </div>`
        )
        .addTo(group);
    });

    // Relief Vehicles (Simulated Positions)
    if (showVehicles) {
      state.vehicles.forEach((veh, i) => {
        // Slight offset so co-located vehicles at depot stay individually clickable
        const offset = i * 0.004;
        L.marker([veh.coordinates.lat + offset, veh.coordinates.lng + offset], {
          icon: makeMarkerIcon(
            veh.status === 'Maintenance'
              ? '#64748B'
              : veh.status === 'Available'
              ? '#10B981'
              : '#06B6D4',
            'V'
          ),
        })
          .bindPopup(
            `<div style="font-size:12px;">
              <strong>${veh.callSign}</strong><br/>
              Type: ${veh.type}<br/>
              Status: <b>${veh.status}</b><br/>
              Location: ${veh.currentLocation}<br/>
              <span style="color:#fbbf24;">${veh.dataTag}</span>
            </div>`
          )
          .addTo(group);
      });
    }
  }, [state, showNetwork, showRoutes, showVehicles]);

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-white flex items-center gap-2">
            <MapIcon className="w-6 h-6 text-sky-400" />
            Live Operations Map — Rajampet Corridor
          </h1>
          <p className="text-xs sm:text-sm text-slate-400">
            OpenStreetMap + Leaflet geospatial view of warehouses, affected zones, simulated vehicle locations, reported blockages, and detour routes.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setShowNetwork(!showNetwork)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
              showNetwork
                ? 'bg-sky-500/20 text-sky-300 border-sky-500/40'
                : 'bg-slate-900 text-slate-400 border-slate-800'
            }`}
          >
            Road Network
          </button>
          <button
            onClick={() => setShowRoutes(!showRoutes)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
              showRoutes
                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                : 'bg-slate-900 text-slate-400 border-slate-800'
            }`}
          >
            Optimised Routes
          </button>
          <button
            onClick={() => setShowVehicles(!showVehicles)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
              showVehicles
                ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
                : 'bg-slate-900 text-slate-400 border-slate-800'
            }`}
          >
            Simulated Vehicles
          </button>
        </div>
      </div>

      {/* Safety Notice */}
      <div className="rounded-xl bg-amber-500/10 border border-amber-500/30 px-4 py-2.5 text-xs text-amber-200 flex items-center gap-2">
        <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0" />
        <span>
          <strong>Geospatial Verification Notice:</strong> Vehicle coordinates are <strong>SIMULATED POSITIONS</strong> and optimised routes use the regional simulated road graph avoiding reported blockages. Confirm on-ground passability before live dispatch.
        </span>
      </div>

      <div className="grid lg:grid-cols-12 gap-5">
        {/* Leaflet Map Container */}
        <div className="lg:col-span-9 rounded-2xl overflow-hidden border border-slate-800 bg-[#0B1324] shadow-xl">
          <div ref={mapContainerRef} className="w-full h-[520px]" />
        </div>

        {/* Map Legend & Road Corridor Control */}
        <div className="lg:col-span-3 space-y-4">
          <div className="rounded-2xl bg-[#0B1324] border border-slate-800 p-4 space-y-3">
            <h2 className="font-display font-bold text-sm text-white flex items-center gap-2">
              <Layers className="w-4 h-4 text-sky-400" />
              Map Legend
            </h2>
            <div className="space-y-2 text-xs text-slate-300">
              <div className="flex items-center gap-2.5">
                <span className="w-5 h-5 rounded-full bg-blue-600 text-white font-bold text-[10px] flex items-center justify-center border border-white">
                  W
                </span>
                <span>Regional Warehouse (3)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-5 h-5 rounded-full bg-orange-600 text-white font-bold text-[10px] flex items-center justify-center border border-white">
                  #1
                </span>
                <span>Affected Community (Priority)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-5 h-5 rounded-full bg-emerald-500 text-white font-bold text-[10px] flex items-center justify-center border border-white">
                  V
                </span>
                <span>Relief Vehicle (Simulated Pos.)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-5 h-5 rounded-full bg-red-600 text-white font-bold text-[10px] flex items-center justify-center border border-white">
                  X
                </span>
                <span>Reported Blocked Road</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-5 h-1 bg-sky-400 rounded" />
                <span>Optimised Detour Path</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-[#0B1324] border border-slate-800 p-4 space-y-3">
            <h2 className="font-display font-bold text-sm text-white flex items-center gap-2">
              <Navigation className="w-4 h-4 text-amber-400" />
              Road Blockage Controls
            </h2>
            <p className="text-[11px] text-slate-400">
              Toggle road status and re-run swarm to verify live detour recalculation:
            </p>
            <div className="space-y-2 max-h-[260px] overflow-y-auto pr-1">
              {state.roadEdges.slice(0, 8).map((edge) => (
                <div
                  key={edge.id}
                  className="p-2.5 rounded-xl bg-slate-900/70 border border-slate-800 text-[11px] flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="font-semibold text-white truncate">{edge.roadName}</div>
                    <div className={edge.blocked ? 'text-red-400 font-semibold' : 'text-slate-400'}>
                      {edge.blocked ? 'REPORTED BLOCKED' : `${edge.distanceKm} km • Clear`}
                    </div>
                  </div>
                  <button
                    onClick={() => toggleRoadBlock(edge.id)}
                    className={`px-2 py-1 rounded text-[10px] font-bold shrink-0 cursor-pointer ${
                      edge.blocked
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : 'bg-red-500/20 text-red-300'
                    }`}
                  >
                    {edge.blocked ? 'Unblock' : 'Block'}
                  </button>
                </div>
              ))}
            </div>
            <button
              onClick={() => runSimulation('Route Recalculation Run')}
              className="w-full py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              Recalculate Routes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
