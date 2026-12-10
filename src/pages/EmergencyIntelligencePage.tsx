import React, { useState } from 'react';
import {
  AlertTriangle,
  CloudRain,
  Droplets,
  PlusCircle,
  RefreshCw,
  ShieldAlert,
  Thermometer,
  Users,
  Wind,
} from 'lucide-react';
import { useSwarm } from '../context/SwarmContext';
import { EmergencyReport, EmergencyStatus, SeverityLevel } from '../types/jeevansetu';

export const EmergencyIntelligencePage: React.FC = () => {
  const { state, createEmergency, updateEmergencyStatus, refreshWeather } = useSwarm();

  const [title, setTitle] = useState('');
  const [type, setType] = useState<EmergencyReport['type']>('Flood');
  const [location, setLocation] = useState('');
  const [severity, setSeverity] = useState<SeverityLevel>('High');
  const [population, setPopulation] = useState(350);
  const [water, setWater] = useState(150);
  const [food, setFood] = useState(120);
  const [firstAid, setFirstAid] = useState(25);
  const [medicalUrgency, setMedicalUrgency] = useState(78);
  const [vulnerabilityIndex, setVulnerabilityIndex] = useState(75);
  const [isolationHours, setIsolationHours] = useState(7);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [loadingWeather, setLoadingWeather] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !location.trim()) return;
    createEmergency({
      title: title.trim(),
      type,
      location: location.trim(),
      severity,
      affectedPopulation: Math.max(1, Number(population)),
      requiredSupplies: {
        water: Math.max(0, Number(water)),
        food: Math.max(0, Number(food)),
        firstAid: Math.max(0, Number(firstAid)),
      },
      medicalUrgency,
      vulnerabilityIndex,
      isolationHours,
    });
    setFeedback(`Emergency report "${title}" logged and mapped into active swarm queue.`);
    setTitle('');
    setLocation('');
  };

  const handleRefreshWeather = async () => {
    setLoadingWeather(true);
    await refreshWeather();
    setLoadingWeather(false);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-white flex items-center gap-2">
            <ShieldAlert className="w-6 h-6 text-red-400" />
            Emergency Intelligence &amp; Weather Intake
          </h1>
          <p className="text-xs sm:text-sm text-slate-400">
            Agent 1 monitors regional weather, logs incoming emergency reports, and feeds priority needs to the swarm.
          </p>
        </div>
      </div>

      {/* Weather Monitoring Widget (Open-Meteo + Simulated Fallback) */}
      <div className="rounded-2xl bg-[#0B1324] border border-slate-800 p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <CloudRain className="w-5 h-5 text-sky-400" />
            <span className="font-display font-bold text-white text-base">
              {state.weather.location}
            </span>
            <span className="px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-300 border border-sky-500/30 text-[10px] font-mono-tech">
              {state.weather.source}
            </span>
          </div>
          <p className="text-xs text-slate-400">
            Condition: <span className="text-slate-200 font-medium">{state.weather.condition}</span> • Flood Risk:{' '}
            <span className="text-red-400 font-bold">{state.weather.floodRisk}</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs">
            <Thermometer className="w-4 h-4 text-amber-400" />
            <span>{state.weather.temperatureC}°C</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs">
            <Droplets className="w-4 h-4 text-sky-400" />
            <span>{state.weather.precipitationMm} mm</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs">
            <Wind className="w-4 h-4 text-cyan-400" />
            <span>{state.weather.windSpeedKmh} km/h</span>
          </div>
          <button
            onClick={handleRefreshWeather}
            disabled={loadingWeather}
            className="px-3.5 py-2 rounded-xl bg-sky-600/20 hover:bg-sky-600/30 text-sky-300 border border-sky-500/30 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loadingWeather ? 'animate-spin' : ''}`} />
            Sync Open-Meteo
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        {/* Create Emergency Report Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-5 rounded-2xl bg-[#0B1324] border border-slate-800 p-5 space-y-4"
        >
          <h2 className="font-display font-bold text-lg text-white flex items-center gap-2">
            <PlusCircle className="w-5 h-5 text-sky-400" />
            Create Emergency Report
          </h2>

          {feedback && (
            <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-xs text-emerald-300">
              {feedback}
            </div>
          )}

          <div>
            <label className="block text-xs text-slate-400 mb-1">Emergency Title</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Siddavatam Bridge Overflow"
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:border-sky-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-slate-400 mb-1">Emergency Type</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as EmergencyReport['type'])}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:border-sky-500"
              >
                <option value="Flood">Flood</option>
                <option value="Cyclone">Cyclone</option>
                <option value="Landslide">Landslide</option>
                <option value="Supply Disruption">Supply Disruption</option>
                <option value="Medical Crisis">Medical Crisis</option>
              </select>
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Severity</label>
              <select
                value={severity}
                onChange={(e) => setSeverity(e.target.value as SeverityLevel)}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:border-sky-500"
              >
                <option value="Critical">Critical</option>
                <option value="High">High</option>
                <option value="Moderate">Moderate</option>
                <option value="Low">Low</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-slate-400 mb-1">Community / Location</label>
              <input
                type="text"
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Penagalur Ward"
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:border-sky-500"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Affected Population</label>
              <input
                type="number"
                min={1}
                value={population}
                onChange={(e) => setPopulation(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:border-sky-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs text-slate-400 mb-1">Water Units</label>
              <input
                type="number"
                min={0}
                value={water}
                onChange={(e) => setWater(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Food Packets</label>
              <input
                type="number"
                min={0}
                value={food}
                onChange={(e) => setFood(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">First-Aid Kits</label>
              <input
                type="number"
                min={0}
                value={firstAid}
                onChange={(e) => setFirstAid(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs text-slate-400 mb-1">Medical Urgency</label>
              <input
                type="number"
                min={0}
                max={100}
                value={medicalUrgency}
                onChange={(e) => setMedicalUrgency(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Vulnerability</label>
              <input
                type="number"
                min={0}
                max={100}
                value={vulnerabilityIndex}
                onChange={(e) => setVulnerabilityIndex(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Isolation (hrs)</label>
              <input
                type="number"
                min={0}
                max={72}
                value={isolationHours}
                onChange={(e) => setIsolationHours(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-sm font-semibold transition cursor-pointer"
          >
            Log Emergency Report
          </button>
        </form>

        {/* Active Emergencies List */}
        <div className="lg:col-span-7 space-y-4">
          <h2 className="font-display font-bold text-lg text-white flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-400" />
            Active Emergency Incidents ({state.emergencies.length})
          </h2>

          {state.emergencies.map((emg) => (
            <div
              key={emg.id}
              className="rounded-2xl bg-[#0B1324] border border-slate-800 p-5 space-y-3"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono-tech text-xs text-sky-400">{emg.id}</span>
                    <span className="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 text-[10px] font-mono-tech">
                      {emg.dataTag}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        emg.severity === 'Critical'
                          ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                          : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                      }`}
                    >
                      {emg.severity} • {emg.type}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-white mt-1">{emg.title}</h3>
                  <div className="text-xs text-slate-400">{emg.location}</div>
                </div>

                <select
                  value={emg.status}
                  onChange={(e) =>
                    updateEmergencyStatus(emg.id, e.target.value as EmergencyStatus)
                  }
                  className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-semibold text-white"
                >
                  <option value="Active">Active</option>
                  <option value="Responding">Responding</option>
                  <option value="Stabilised">Stabilised</option>
                  <option value="Resolved">Resolved</option>
                </select>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs">
                  <div className="text-slate-400 flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-amber-400" /> Population
                  </div>
                  <div className="font-bold text-white text-sm mt-0.5">
                    {emg.affectedPopulation.toLocaleString()}
                  </div>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs">
                  <div className="text-slate-400">Drinking Water</div>
                  <div className="font-bold text-sky-400 text-sm mt-0.5">
                    {emg.requiredSupplies.water} units
                  </div>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs">
                  <div className="text-slate-400">Food Packets</div>
                  <div className="font-bold text-emerald-400 text-sm mt-0.5">
                    {emg.requiredSupplies.food} pkts
                  </div>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs">
                  <div className="text-slate-400">First-Aid Kits</div>
                  <div className="font-bold text-red-400 text-sm mt-0.5">
                    {emg.requiredSupplies.firstAid} kits
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
