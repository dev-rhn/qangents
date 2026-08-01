import React from 'react';
import { Cpu, Activity, ShieldCheck, Terminal, Command } from 'lucide-react';

interface FooterBarProps {
  selectedModel: string;
  url: string;
}

export const FooterBar: React.FC<FooterBarProps> = ({ selectedModel, url }) => {
  return (
    <footer className="h-8 bg-darkbar text-zinc-400 text-[11px] font-mono border-t border-zinc-800 px-4 flex items-center justify-between z-30 shrink-0 select-none">
      {/* Left status items */}
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-1.5 text-zinc-300">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
          <span className="font-semibold tracking-tight text-white">QAgent v2.4</span>
        </div>

        <div className="hidden sm:flex items-center space-x-1.5 text-zinc-400">
          <Cpu className="w-3 h-3 text-brand-400" />
          <span>Model: <span className="text-zinc-200">{selectedModel}</span></span>
        </div>

        <div className="hidden md:flex items-center space-x-1.5 text-zinc-400 border-l border-zinc-800 pl-3">
          <Activity className="w-3 h-3 text-emerald-400" />
          <span>IR Synthesis: <span className="text-emerald-300">184ms</span></span>
        </div>

        <div className="hidden lg:flex items-center space-x-1.5 text-zinc-400 border-l border-zinc-800 pl-3 truncate max-w-xs">
          <Terminal className="w-3 h-3 text-blue-400" />
          <span className="truncate">Target: <span className="text-zinc-300">{url}</span></span>
        </div>
      </div>

      {/* Right status items */}
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-1 text-zinc-400">
          <ShieldCheck className="w-3 h-3 text-brand-400" />
          <span>Schema: <span className="text-zinc-200">Master-IR v1.0</span></span>
        </div>

        <div className="hidden sm:flex items-center space-x-1 bg-zinc-800/80 px-2 py-0.5 rounded text-[10px] text-zinc-300 border border-zinc-700">
          <Command className="w-2.5 h-2.5 mr-0.5" />
          <span>K</span>
          <span className="ml-1 text-zinc-400">New Scan</span>
        </div>
      </div>
    </footer>
  );
};
