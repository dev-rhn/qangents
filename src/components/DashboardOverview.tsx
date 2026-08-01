import React from 'react';
import { 
  Zap, 
  FileCode2, 
  Clock, 
  CheckCircle2, 
  Globe, 
  ArrowRight, 
  Play, 
  Sparkles,
  TrendingUp,
  ShieldCheck,
  ExternalLink
} from 'lucide-react';
import { SavedScan } from '../types/qagent';
import { SAMPLE_PRESETS } from '../data/mockData';

interface DashboardOverviewProps {
  onStartNewCrawl: () => void;
  onSelectPreset: (presetId: string) => void;
  savedScans: SavedScan[];
  onOpenScan: (scan: SavedScan) => void;
}

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({
  onStartNewCrawl,
  onSelectPreset,
  savedScans,
  onOpenScan,
}) => {
  const metrics = [
    {
      title: 'Total Scenarios Generated',
      value: '1,284',
      change: '+24% this week',
      icon: Zap,
      color: 'text-brand-500',
      bgColor: 'bg-brand-100',
    },
    {
      title: 'QA Time Saved',
      value: '142 Hours',
      change: '~92% manual reduction',
      icon: Clock,
      color: 'text-amber-600',
      bgColor: 'bg-amber-100',
    },
    {
      title: 'Master JSON IR Schemas',
      value: '340',
      change: '100% Dual Output Ready',
      icon: FileCode2,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-100',
    },
    {
      title: 'E2E Execution Success',
      value: '99.4%',
      change: 'Zero false-positive locators',
      icon: CheckCircle2,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Hero Welcome & Quick Crawl Launcher Banner */}
      <div className="bg-gradient-to-r from-brand-500 via-brand-600 to-amber-600 rounded-xl p-6 text-white shadow-card relative overflow-hidden">
        <div className="relative z-10 space-y-3 max-w-2xl">
          <div className="inline-flex items-center space-x-1.5 bg-white/20 backdrop-blur-md px-2.5 py-0.5 rounded-full text-xs font-mono font-medium text-white border border-white/30">
            <Sparkles className="w-3.5 h-3.5 fill-current" />
            <span>Autonomous AI QA Testing Agent</span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight">
            One-Click QA Documentation & Executable Automation
          </h1>

          <p className="text-xs text-white/90 leading-relaxed">
            QAgent crawls any web URL, extracts DOM & ARIA accessibility trees, synthesizes a Master JSON Intermediate Representation (IR), and outputs both human-readable QA specs & Playwright/Cypress code in under 60 seconds.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              onClick={onStartNewCrawl}
              className="flex items-center space-x-2 bg-white text-brand-700 hover:bg-brand-50 font-bold text-xs px-4 py-2.5 rounded-lg shadow-md transition-all transform active:scale-95"
            >
              <Globe className="w-4 h-4 text-brand-600" />
              <span>Start New URL Crawl</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <div className="flex items-center space-x-2 text-xs font-mono text-white/80">
              <ShieldCheck className="w-4 h-4" />
              <span>Gemma-2-9b Active</span>
            </div>
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m) => {
          const Icon = m.icon;
          return (
            <div key={m.title} className="bg-white border border-borderLight rounded-xl p-4 shadow-card space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-textSecondary font-medium">{m.title}</span>
                <div className={`p-2 rounded-lg ${m.bgColor} ${m.color}`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>

              <div className="flex items-baseline justify-between">
                <span className="text-xl font-bold font-mono text-textPrimary tracking-tight">{m.value}</span>
                <span className="text-[10px] font-mono text-emerald-600 font-semibold">{m.change}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Presets Gallery */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-textPrimary">Instant Demo Target Presets</h2>
          <span className="text-xs text-textSecondary font-mono">Pre-analyzed Master JSON IRs</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SAMPLE_PRESETS.map((preset) => (
            <div
              key={preset.id}
              onClick={() => onSelectPreset(preset.id)}
              className="bg-white border border-borderLight hover:border-brand-300 rounded-xl p-4 shadow-card hover:shadow-md transition-all cursor-pointer space-y-3 group"
            >
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-brand-100 text-brand-700 font-semibold border border-brand-200">
                  {preset.category} • {preset.badge}
                </span>
                <ArrowRight className="w-4 h-4 text-textSecondary group-hover:text-brand-500 group-hover:translate-x-1 transition-all" />
              </div>

              <div>
                <h3 className="text-sm font-bold text-textPrimary group-hover:text-brand-600 transition-colors">
                  {preset.name}
                </h3>
                <p className="font-mono text-[11px] text-textSecondary truncate">{preset.url}</p>
              </div>

              <p className="text-xs text-textSecondary leading-relaxed">{preset.description}</p>

              <div className="pt-2 border-t border-borderLight flex items-center justify-between text-xs font-mono text-textSecondary">
                <span>{preset.masterJson.scenarios.length} Scenarios</span>
                <span className="text-emerald-600 font-semibold">Playwright + Cypress Ready</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Scans Table */}
      <div className="bg-white border border-borderLight rounded-xl overflow-hidden shadow-card space-y-3 p-4">
        <div className="flex items-center justify-between border-b border-borderLight pb-3">
          <div>
            <h2 className="text-sm font-bold text-textPrimary">Recent Crawling & Recon Scans</h2>
            <p className="text-xs text-textSecondary">History of master IR schemas generated</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-canvas border-b border-borderLight text-[10px] text-textSecondary uppercase">
              <tr>
                <th className="px-4 py-2.5">Target Web URL</th>
                <th className="px-4 py-2.5">Page Category</th>
                <th className="px-4 py-2.5">Scenarios</th>
                <th className="px-4 py-2.5">Automation Coverage</th>
                <th className="px-4 py-2.5">Status</th>
                <th className="px-4 py-2.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-borderLight">
              {savedScans.map((scan) => (
                <tr key={scan.id} className="hover:bg-canvas/60 transition-colors">
                  <td className="px-4 py-3 font-semibold text-textPrimary max-w-xs truncate" title={scan.url}>
                    {scan.url}
                  </td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-0.5 rounded text-[10px] bg-canvas border border-borderLight text-textSecondary font-sans">
                      {scan.pageType}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-bold text-brand-600">{scan.testCount} Test Cases</td>
                  <td className="px-4 py-3 text-emerald-600 font-bold">{scan.coverage}%</td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center space-x-1 text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 text-[10px] font-semibold">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                      <span>{scan.status}</span>
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() => onOpenScan(scan)}
                      className="px-2.5 py-1 bg-brand-50 hover:bg-brand-100 text-brand-700 border border-brand-200 rounded font-semibold text-xs transition-colors"
                    >
                      View IR & Code
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
