import React from 'react';
import { useApp } from '../../context/AppContext';
import { PlayCircle, ShieldCheck, RefreshCw, Zap } from 'lucide-react';

export const DemoBanner: React.FC = () => {
  const { startEmergencyDemoWorkflow, resetDemoData, currentUser } = useApp();

  return (
    <div className="bg-gradient-to-r from-slate-900 via-teal-950 to-slate-900 text-white text-xs py-2 px-4 border-b border-teal-800/40">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center space-x-2">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="font-bold text-teal-200">DEMO MODE ACTIVE</span>
          <span className="hidden sm:inline text-slate-400">|</span>
          <span className="hidden sm:inline text-slate-300">
            Simulated Karnataka Rural Healthcare Network (Channapatna Hobli)
          </span>
        </div>

        <div className="flex items-center space-x-3 ml-auto">
          <button
            onClick={startEmergencyDemoWorkflow}
            className="flex items-center space-x-1 px-2.5 py-1 rounded bg-amber-500 text-slate-950 font-extrabold hover:bg-amber-400 transition-colors shadow-sm text-[11px]"
          >
            <PlayCircle className="w-3.5 h-3.5" />
            <span>Run Emergency Demo</span>
          </button>

          <button
            onClick={resetDemoData}
            className="flex items-center space-x-1 text-slate-400 hover:text-white transition-colors text-[11px]"
            title="Reset data to factory sample seed"
          >
            <RefreshCw className="w-3 h-3" />
            <span className="hidden md:inline">Reset Seed</span>
          </button>
        </div>
      </div>
    </div>
  );
};
