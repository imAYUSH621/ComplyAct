"use client";

import React, { useEffect, useRef } from 'react';

interface ReasoningStreamProps {
  logs: string[];
  setLogs: React.Dispatch<React.SetStateAction<string[]>>;
}

export default function ReasoningStream({ logs, setLogs }: ReasoningStreamProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ws = new WebSocket('ws://localhost:8000/ws/reasoning');
    
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.type === 'log') {
        setLogs(prev => [...prev, data.message]);
      }
    };

    return () => ws.close();
  }, [setLogs]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden h-full flex flex-col">
      <div className="bg-slate-800 px-4 py-2 flex items-center justify-between">
        <span className="text-xs font-mono text-slate-400 uppercase tracking-widest">Reasoning Stream (Live)</span>
        <div className="flex space-x-1">
          <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
          <div className="w-2 h-2 rounded-full bg-slate-600"></div>
          <div className="w-2 h-2 rounded-full bg-slate-600"></div>
        </div>
      </div>
      <div 
        ref={scrollRef}
        className="flex-1 p-6 font-mono text-sm space-y-3 overflow-y-auto max-h-[600px] scrollbar-thin scrollbar-thumb-slate-700"
      >
        {logs.length === 0 && (
          <div className="text-slate-600 h-full flex items-center justify-center italic">
            Waiting for AIRIA-COMPLY Agent to initialize...
          </div>
        )}
        {logs.map((log, idx) => {
          let typeClass = "text-slate-300";
          if (log.includes("Agent A")) typeClass = "text-blue-400";
          if (log.includes("Agent B")) typeClass = "text-indigo-400";
          if (log.includes("Agent C")) typeClass = "text-amber-400 font-bold";
          if (log.includes("AIRIA Routing")) typeClass = "text-cyan-400";
          if (log.includes("Final State")) typeClass = "text-green-400 font-bold border-t border-slate-800 pt-4";

          return (
            <div key={idx} className={`${typeClass} transition-all duration-300 animate-in fade-in slide-in-from-left-2`}>
              <span className="opacity-40 mr-2">[{new Date().toLocaleTimeString([], { hour12: false })}]</span>
              {log}
            </div>
          );
        })}
      </div>
    </div>
  );
}
