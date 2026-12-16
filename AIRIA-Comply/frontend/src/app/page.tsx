"use client";

import React, { useState, useEffect, useRef } from 'react';
import ReasoningStream from '@/components/ReasoningStream';
import AgentStatus from '@/components/AgentStatus';

export default function AiriaComplyDashboard() {
  const [logs, setLogs] = useState<string[]>([]);
  const [isAuditing, setIsAuditing] = useState(false);
  const [taskInfo, setTaskInfo] = useState({ id: '', status: 'IDLE', score: 0 });

  const startAudit = async () => {
    setIsAuditing(true);
    setLogs([]);
    try {
      const res = await fetch('http://localhost:8000/start-audit', { method: 'POST' });
      const data = await res.json();
      setTaskInfo(prev => ({ ...prev, id: data.task_id, status: 'QUEUED' }));
    } catch (err) {
      console.error("Failed to start audit", err);
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-50 p-8 font-sans">
      <header className="flex justify-between items-center mb-12 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">
            AIRIA-COMPLY
          </h1>
          <p className="text-slate-400 mt-2">Autonomous Governance & Model-Agnostic SRE</p>
        </div>
        <button 
          onClick={startAudit}
          disabled={isAuditing}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 transition-all rounded-lg font-semibold shadow-lg shadow-blue-900/20"
        >
          {isAuditing ? 'Auditing in Progress...' : 'Start New Governance Audit'}
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Agent Status & Stats */}
        <div className="lg:col-span-1 space-y-6">
          <AgentStatus logs={logs} />
          
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
            <h3 className="text-slate-400 text-sm font-medium uppercase mb-4">AIRIA Platform Metrics</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span>Faithfulness</span>
                <span className="text-green-400 font-mono">0.92</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-green-500 h-full w-[92%]"></div>
              </div>
              <div className="flex justify-between items-center mt-4">
                <span>Cost Optimized</span>
                <span className="text-blue-400 font-mono">35%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Reasoning Stream */}
        <div className="lg:col-span-2">
          <ReasoningStream logs={logs} setLogs={setLogs} />
        </div>
      </div>
    </main>
  );
}
