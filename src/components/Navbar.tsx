import React from 'react';
import { Terminal, Zap, Shield, Sparkles, SlidersHorizontal, ExternalLink, Code2 } from 'lucide-react';

interface NavbarProps {
  onOpenNewCrawl: () => void;
  selectedModel: string;
  onChangeModel: (model: string) => void;
  onSelectPreset: (presetId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenNewCrawl,
  selectedModel,
  onChangeModel,
  onSelectPreset,
}) => {
  return (
    <header className="h-14 bg-white border-b border-borderLight px-4 flex items-center justify-between sticky top-0 z-30 shadow-subtle">
      {/* Left Branding */}
      <div className="flex items-center space-x-3">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-brand-600 flex items-center justify-center text-white font-mono font-bold text-lg shadow-sm">
          Q
        </div>
        <div className="flex items-center space-x-2">
          <span className="font-bold text-lg tracking-tight text-textPrimary">QAgent</span>
          <span className="text-[10px] font-mono bg-brand-100 text-brand-700 px-1.5 py-0.5 rounded border border-brand-200 font-semibold">
            MVP v2.4
          </span>
        </div>

        <div className="hidden md:flex items-center ml-4 space-x-1 text-xs text-textSecondary border-l border-borderLight pl-4">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="font-medium text-emerald-700">Recon Engine Ready</span>
        </div>
      </div>

      {/* Middle Model & Quick Preset Switcher */}
      <div className="hidden lg:flex items-center space-x-3 text-xs">
        <div className="flex items-center space-x-1 bg-canvas border border-borderLight rounded-md px-2.5 py-1">
          <Sparkles className="w-3.5 h-3.5 text-brand-500" />
          <span className="text-textSecondary font-medium">AI Engine:</span>
          <select
            value={selectedModel}
            onChange={(e) => onChangeModel(e.target.value)}
            className="bg-transparent font-mono text-xs text-textPrimary font-medium focus:outline-none cursor-pointer"
          >
            <option value="Gemma-2-9b-IT">Gemma-2-9b-IT (Fast IR)</option>
            <option value="Gemma-2-27b-IT">Gemma-2-27b-IT (Comprehensive)</option>
            <option value="Gemini-1.5-Pro">Gemini-1.5-Pro (Deep Reasoning)</option>
          </select>
        </div>

        <div className="flex items-center space-x-1">
          <span className="text-textSecondary text-[11px]">Quick Targets:</span>
          <button
            onClick={() => onSelectPreset('ecommerce-checkout')}
            className="px-2 py-0.5 rounded text-[11px] bg-canvas hover:bg-brand-50 text-textPrimary hover:text-brand-600 border border-borderLight transition-colors font-mono"
          >
            Acme Checkout
          </button>
          <button
            onClick={() => onSelectPreset('saas-auth-login')}
            className="px-2 py-0.5 rounded text-[11px] bg-canvas hover:bg-brand-50 text-textPrimary hover:text-brand-600 border border-borderLight transition-colors font-mono"
          >
            DevFlow Login
          </button>
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center space-x-3">
        <button
          onClick={onOpenNewCrawl}
          className="flex items-center space-x-1.5 bg-brand-500 hover:bg-brand-600 text-white font-medium text-xs px-3 py-1.5 rounded-md shadow-sm transition-all transform active:scale-95"
        >
          <Zap className="w-3.5 h-3.5 fill-current" />
          <span>New URL Crawl</span>
        </button>

        <a
          href="https://github.com"
          target="_blank"
          rel="noreferrer"
          className="hidden sm:flex items-center space-x-1 text-xs text-textSecondary hover:text-textPrimary bg-canvas border border-borderLight px-2.5 py-1.5 rounded-md transition-colors"
        >
          <Code2 className="w-3.5 h-3.5" />
          <span>Docs</span>
          <ExternalLink className="w-3 h-3 text-textSecondary" />
        </a>
      </div>
    </header>
  );
};
