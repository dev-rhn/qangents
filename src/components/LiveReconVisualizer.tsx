import React from 'react';
import { 
  Globe, 
  Cpu, 
  FileCode2, 
  FileText, 
  Play, 
  CheckCircle2, 
  Terminal, 
  Sparkles, 
  ArrowRight,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { CrawlLog } from '../types/qagent';

interface LiveReconVisualizerProps {
  logs: CrawlLog[];
  currentPhase: 'CRAWL' | 'INTENT' | 'IR_GEN' | 'SYNTHESIS' | 'COMPLETE';
  progressPercentage: number;
  onViewOutput: (tab: 'master-ir' | 'manual-docs' | 'automation-code') => void;
  targetUrl: string;
}

export const LiveReconVisualizer: React.FC<LiveReconVisualizerProps> = ({
  logs,
  currentPhase,
  progressPercentage,
  onViewOutput,
  targetUrl,
}) => {
  const steps = [
    {
      key: 'CRAWL',
      stepNumber: '01',
      title: 'Web Crawling & Recon',
      subtitle: 'Playwright Headless Browser',
      details: 'DOM tree, ARIA labels, interactive node mapping, & visual snapshot',
      icon: Globe,
    },
    {
      key: 'INTENT',
      stepNumber: '02',
      title: 'Intent & Context Analysis',
      subtitle: 'Gemma-2-9b AI Engine',
      details: 'Classifying page intent & semantic form component bounds',
      icon: Cpu,
    },
    {
      key: 'IR_GEN',
      stepNumber: '03',
      title: 'Master JSON IR Generation',
      subtitle: 'Intermediate Representation',
      details: 'Strict schema with positive, negative, & edge case test steps',
      icon: FileCode2,
    },
    {
      key: 'SYNTHESIS',
      stepNumber: '04',
      title: 'Dual Output Generator',
      subtitle: 'Docs & Automation Code',
      details: 'Markdown / Jira JSON / Playwright TS & Cypress JS',
      icon: Sparkles,
    },
  ];

  const getStepStatus = (key: string) => {
    if (currentPhase === 'COMPLETE') return 'completed';
    const phaseOrder = ['CRAWL', 'INTENT', 'IR_GEN', 'SYNTHESIS'];
    const currentIndex = phaseOrder.indexOf(currentPhase);
    const stepIndex = phaseOrder.indexOf(key);

    if (stepIndex < currentIndex) return 'completed';
    if (stepIndex === currentIndex) return 'active';
    return 'pending';
  };

  return (
    <div className="space-y-4">
      {/* Top Banner Progress */}
      <div className="bg-white border border-borderLight rounded-xl p-4 shadow-card space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center space-x-2">
            <div className="w-2.5 h-2.5 rounded-full bg-brand-500 animate-ping"></div>
            <h3 className="text-sm font-semibold text-textPrimary">
              {currentPhase === 'COMPLETE' ? 'Recon & Master IR Synthesis Complete!' : 'Live Recon & Dual Generation Engine Pipeline'}
            </h3>
          </div>
          <div className="flex items-center space-x-2">
            <span className="font-mono text-xs font-bold text-brand-600">{progressPercentage}%</span>
            <div className="w-28 bg-canvas rounded-full h-2 overflow-hidden border border-borderLight">
              <div
                className="bg-gradient-to-r from-brand-500 to-amber-500 h-full transition-all duration-300"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Stepper Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 pt-2">
          {steps.map((s) => {
            const status = getStepStatus(s.key);
            const Icon = s.icon;

            return (
              <div
                key={s.key}
                className={`p-3 rounded-lg border transition-all ${
                  status === 'completed'
                    ? 'bg-emerald-50/50 border-emerald-200'
                    : status === 'active'
                    ? 'bg-brand-50/60 border-brand-300 ring-2 ring-brand-500/20 shadow-sm'
                    : 'bg-canvas border-borderLight opacity-60'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-mono text-[10px] font-bold text-textSecondary uppercase">
                    Step {s.stepNumber}
                  </span>
                  {status === 'completed' ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  ) : status === 'active' ? (
                    <div className="w-4 h-4 border-2 border-brand-500 border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <div className="w-2 h-2 rounded-full bg-gray-300"></div>
                  )}
                </div>

                <div className="flex items-center space-x-2 mb-1">
                  <Icon className={`w-4 h-4 ${status === 'active' ? 'text-brand-600' : 'text-textPrimary'}`} />
                  <span className="text-xs font-semibold text-textPrimary truncate">{s.title}</span>
                </div>

                <p className="text-[11px] font-medium text-brand-700 font-mono mb-1">{s.subtitle}</p>
                <p className="text-[10px] text-textSecondary leading-tight">{s.details}</p>
              </div>
            );
          })}
        </div>

        {/* Action Buttons if Complete */}
        {currentPhase === 'COMPLETE' && (
          <div className="pt-3 border-t border-borderLight flex flex-wrap items-center justify-between gap-2 bg-brand-50/50 p-3 rounded-lg border border-brand-200">
            <div className="flex items-center space-x-2 text-xs text-brand-800 font-medium">
              <Zap className="w-4 h-4 text-brand-500 fill-current" />
              <span>Dual outputs compiled ready for inspect, export, or execution!</span>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => onViewOutput('master-ir')}
                className="flex items-center space-x-1 px-3 py-1.5 bg-white border border-brand-300 hover:bg-brand-100 text-brand-700 text-xs font-semibold rounded-md shadow-subtle transition-colors"
              >
                <FileCode2 className="w-3.5 h-3.5" />
                <span>Master JSON IR</span>
              </button>

              <button
                onClick={() => onViewOutput('manual-docs')}
                className="flex items-center space-x-1 px-3 py-1.5 bg-white border border-brand-300 hover:bg-brand-100 text-brand-700 text-xs font-semibold rounded-md shadow-subtle transition-colors"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>QA Specs (MD/CSV)</span>
              </button>

              <button
                onClick={() => onViewOutput('automation-code')}
                className="flex items-center space-x-1 px-3 py-1.5 bg-brand-500 hover:bg-brand-600 text-white text-xs font-semibold rounded-md shadow-sm transition-colors"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Automation Code</span>
                <ArrowRight className="w-3 h-3 ml-0.5" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Terminal Real-Time Extraction Feed */}
      <div className="bg-zinc-950 rounded-xl border border-zinc-800 shadow-xl overflow-hidden text-xs font-mono code-dark">
        {/* Terminal Header */}
        <div className="bg-zinc-900 px-4 py-2 border-b border-zinc-800 flex items-center justify-between text-zinc-400">
          <div className="flex items-center space-x-2">
            <div className="flex space-x-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/80"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></div>
            </div>
            <span className="text-[11px] text-zinc-300 font-semibold ml-2">qagent-recon-stream.log</span>
          </div>

          <div className="flex items-center space-x-3 text-[10px]">
            <span className="text-zinc-500">PLAYWRIGHT v1.42</span>
            <span className="text-zinc-500">HEADLESS CHROME</span>
            <span className="text-emerald-400 font-semibold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
              STREAM ACTIVE
            </span>
          </div>
        </div>

        {/* Terminal Log Console Window */}
        <div className="p-4 h-64 overflow-y-auto space-y-1 text-zinc-300 leading-relaxed font-mono">
          {logs.map((log) => {
            let badgeColor = 'text-zinc-400';
            if (log.level === 'success') badgeColor = 'text-emerald-400 font-semibold';
            if (log.level === 'warn') badgeColor = 'text-amber-400';
            if (log.level === 'error') badgeColor = 'text-rose-400';

            return (
              <div key={log.id} className="flex items-start space-x-2 text-[11px]">
                <span className="text-zinc-600 select-none">{log.timestamp}</span>
                <span className={`px-1 rounded text-[10px] bg-zinc-900 border border-zinc-800 ${
                  log.phase === 'CRAWL' ? 'text-blue-400' :
                  log.phase === 'INTENT' ? 'text-purple-400' :
                  log.phase === 'IR_GEN' ? 'text-brand-400' : 'text-amber-400'
                }`}>
                  [{log.phase}]
                </span>
                <span className={badgeColor}>{log.message}</span>
                {log.details && <span className="text-zinc-500 font-mono">({log.details})</span>}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
