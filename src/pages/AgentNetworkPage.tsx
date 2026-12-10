import React from 'react';
import { ArrowRight, Bot, MessageSquare, Play } from 'lucide-react';
import { useSwarm } from '../context/SwarmContext';

export const AgentNetworkPage: React.FC = () => {
  const { state, isSimulating, runSimulation } = useSwarm();

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-white flex items-center gap-2">
            <Bot className="w-6 h-6 text-sky-400" />
            AI Agent Swarm Network (6 Collaborative Agents)
          </h1>
          <p className="text-xs sm:text-sm text-slate-400">
            Inspect live agent statuses, decision outputs, inputs, and agent-to-agent coordination messages.
          </p>
        </div>
        <button
          onClick={() => runSimulation('Agent Swarm Diagnostics Run')}
          disabled={isSimulating}
          className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold flex items-center gap-2 cursor-pointer"
        >
          <Play className="w-4 h-4" />
          Execute Swarm Cycle
        </button>
      </div>

      {/* Visual Collaboration Flow */}
      <div className="rounded-2xl bg-[#0B1324] border border-slate-800 p-5">
        <div className="text-xs font-semibold text-sky-400 uppercase tracking-wider mb-3">
          Collaborative Decision Pipeline
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {[
            '1. Disaster Intelligence',
            '2. Priority Allocation',
            '3. Supply Intelligence',
            '4. Fleet Management',
            '5. Geospatial Routing',
            '6. Master Orchestrator',
            'Human Approval Gate',
          ].map((node, idx, arr) => (
            <React.Fragment key={node}>
              <span className="px-3 py-1.5 rounded-xl bg-slate-900 border border-sky-500/30 text-slate-100 font-semibold">
                {node}
              </span>
              {idx < arr.length - 1 && <ArrowRight className="w-4 h-4 text-sky-500 shrink-0" />}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Six Agent Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {state.agentStates.map((agent) => (
          <div
            key={agent.id}
            className="rounded-2xl bg-[#0B1324] border border-slate-800 p-5 space-y-3"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="font-display font-bold text-base text-white">{agent.name}</h2>
                <div className="text-xs text-sky-400">{agent.role}</div>
              </div>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase border ${
                  agent.status === 'Completed'
                    ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                    : agent.status === 'Alert'
                    ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                    : agent.status === 'Active'
                    ? 'bg-sky-500/15 text-sky-300 border-sky-500/30'
                    : 'bg-slate-800 text-slate-400 border-slate-700'
                }`}
              >
                {agent.status}
              </span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
                <div className="text-[10px] text-slate-500 uppercase">Current Task</div>
                <div className="text-slate-200 mt-0.5">{agent.currentTask}</div>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
                <div className="text-[10px] text-slate-500 uppercase">Input Signal</div>
                <div className="text-slate-300 mt-0.5">{agent.lastInput}</div>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
                <div className="text-[10px] text-slate-500 uppercase">Decision Output</div>
                <div className="text-sky-300 mt-0.5 font-medium">{agent.lastDecision}</div>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
                <div className="text-[10px] text-slate-500 uppercase">Execution Result</div>
                <div className="text-emerald-300 mt-0.5 font-mono-tech text-[11px]">
                  {agent.lastResult}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Agent-to-Agent Communication History */}
      <div className="rounded-2xl bg-[#0B1324] border border-slate-800 p-5 space-y-3">
        <h2 className="font-display font-bold text-base text-white flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-sky-400" />
          Agent-to-Agent Communication History
        </h2>
        {state.agentMessages.length === 0 ? (
          <div className="text-xs text-slate-400 py-6 text-center border border-dashed border-slate-800 rounded-xl">
            No inter-agent messages yet. Click &ldquo;Execute Swarm Cycle&rdquo; to observe real-time agent handoffs.
          </div>
        ) : (
          <div className="space-y-2 max-h-[320px] overflow-y-auto pr-1">
            {state.agentMessages.map((m) => (
              <div
                key={m.id}
                className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div className="space-y-0.5">
                  <div className="flex items-center gap-1.5 font-mono-tech text-[11px]">
                    <span className="text-sky-400 font-bold">{m.from}</span>
                    <ArrowRight className="w-3 h-3 text-slate-500" />
                    <span className="text-emerald-400 font-bold">{m.to}</span>
                  </div>
                  <p className="text-slate-200">{m.message}</p>
                </div>
                <span className="text-[10px] text-slate-500 font-mono-tech shrink-0">
                  {new Date(m.timestamp).toLocaleTimeString()}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
