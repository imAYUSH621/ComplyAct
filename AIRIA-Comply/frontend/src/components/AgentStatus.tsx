"use client";

import React from 'react';
import { FiCheckCircle, FiActivity, FiUserCheck, FiTarget } from 'react-icons/fi';

interface AgentStatusProps {
  logs: string[];
}

export default function AgentStatus({ logs }: AgentStatusProps) {
  const isAgentAActive = logs.some(l => l.includes("Agent A"));
  const isAgentBActive = logs.some(l => l.includes("Agent B"));
  const isAgentCActive = logs.some(l => l.includes("Agent C"));
  const isRoutingActive = logs.some(l => l.includes("AIRIA Routing"));

  const agents = [
    {
      id: 'A',
      name: 'Collector',
      icon: <FiActivity />,
      active: isAgentAActive,
      desc: 'Retrieving data from Slack/SharePoint'
    },
    {
      id: 'B',
      name: 'Compliance',
      icon: <FiTarget />,
      active: isAgentBActive,
      desc: 'Checking against Governance logic'
    },
    {
      id: 'C',
      name: 'HITL Safety',
      icon: <FiUserCheck />,
      active: isAgentCActive,
      desc: 'Admin human-in-the-loop review'
    }
  ];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
      <h3 className="text-slate-400 text-sm font-medium uppercase mb-6">Multi-Agent Orchestration</h3>
      <div className="space-y-6">
        {agents.map((agent, idx) => (
          <div key={agent.id} className="relative">
            <div className={`flex items-start space-x-4 transition-all duration-500 ${agent.active ? 'opacity-100 scale-100' : 'opacity-30 scale-95'}`}>
              <div className={`mt-1 p-2 rounded-lg ${agent.active ? 'bg-blue-900/40 text-blue-400 ring-1 ring-blue-500/50' : 'bg-slate-800 text-slate-500'}`}>
                {agent.icon}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold text-slate-200">{agent.name}</h4>
                  {agent.active && <span className="text-[10px] px-2 py-0.5 bg-blue-500/10 text-blue-400 rounded-full animate-pulse">Running</span>}
                </div>
                <p className="text-xs text-slate-500 mt-1">{agent.desc}</p>
              </div>
            </div>
            {idx < agents.length - 1 && (
              <div className="ml-5 my-2 w-[1px] h-6 bg-slate-800"></div>
            )}
          </div>
        ))}
      </div>
      
      {isRoutingActive && (
        <div className="mt-8 pt-6 border-t border-slate-800">
           <div className="flex items-center space-x-3 text-xs bg-slate-950/50 p-3 rounded-lg border border-slate-800/50">
              <div className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></div>
              <span className="text-slate-400">AIRIA Routing Engine Optimized Target</span>
           </div>
        </div>
      )}
    </div>
  );
}
