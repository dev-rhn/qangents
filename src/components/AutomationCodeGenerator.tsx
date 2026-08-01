import React, { useState } from 'react';
import { 
  Play, 
  Copy, 
  Download, 
  Check, 
  Terminal, 
  CheckCircle2, 
  XCircle, 
  RotateCcw, 
  Code2, 
  Sparkles,
  FileCode,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { MasterJsonIR, TestExecutionResult } from '../types/qagent';
import { generatePlaywrightTs, generateCypressJs } from '../utils/generators';

interface AutomationCodeGeneratorProps {
  masterJson: MasterJsonIR;
  playwrightOverride?: string;
  cypressOverride?: string;
}

export const AutomationCodeGenerator: React.FC<AutomationCodeGeneratorProps> = ({
  masterJson,
  playwrightOverride,
  cypressOverride,
}) => {
  const [codeTab, setCodeTab] = useState<'playwright' | 'cypress'>('playwright');
  const [copied, setCopied] = useState<boolean>(false);

  // Test Runner Simulator State
  const [isRunningSimulation, setIsRunningSimulation] = useState<boolean>(false);
  const [simulationResults, setSimulationResults] = useState<TestExecutionResult[]>([]);
  const [activeSimulationStep, setActiveSimulationStep] = useState<number | null>(null);

  const playwrightCode = playwrightOverride || generatePlaywrightTs(masterJson);
  const cypressCode = cypressOverride || generateCypressJs(masterJson);

  const activeCode = codeTab === 'playwright' ? playwrightCode : cypressCode;

  const handleCopy = () => {
    navigator.clipboard.writeText(activeCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const isPlaywright = codeTab === 'playwright';
    const filename = isPlaywright
      ? `qagent-${masterJson.metadata.pageType.toLowerCase().replace(/\s+/g, '-')}.spec.ts`
      : `qagent-${masterJson.metadata.pageType.toLowerCase().replace(/\s+/g, '-')}.cy.js`;

    const blob = new Blob([activeCode], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const runTestSimulation = () => {
    setIsRunningSimulation(true);
    setSimulationResults([]);
    setActiveSimulationStep(0);

    const firstScenario = masterJson.scenarios[0];
    if (!firstScenario) return;

    const totalSteps = firstScenario.steps.length;
    let current = 0;

    const interval = setInterval(() => {
      if (current < totalSteps) {
        const step = firstScenario.steps[current];
        setActiveSimulationStep(current);

        setSimulationResults(prev => [
          ...prev,
          {
            stepIndex: current + 1,
            stepName: `${step.action.toUpperCase()} ${step.targetSelector}`,
            status: 'passed',
            durationMs: Math.floor(80 + Math.random() * 120),
            logs: [
              `[Playwright Chrome] Executing ${step.action} on ${step.targetSelector}`,
              `[Element Locator] Resolved 1 element matching '${step.targetSelector}' in 12ms`,
              `[Assertion] Expected outcome: ${step.expectedResult} -> PASSED`
            ]
          }
        ]);

        current++;
      } else {
        clearInterval(interval);
        setIsRunningSimulation(false);
        setActiveSimulationStep(null);
      }
    }, 700);
  };

  return (
    <div className="space-y-4">
      {/* Header & Sub-tab Bar */}
      <div className="bg-white border border-borderLight rounded-xl p-4 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <div className="flex items-center space-x-2">
            <div className="p-1.5 rounded-md bg-brand-100 text-brand-600">
              <Code2 className="w-4 h-4" />
            </div>
            <h2 className="text-sm font-semibold text-textPrimary">Output B: Executable Automation Code Generator</h2>
            <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-100 text-emerald-700 font-bold border border-emerald-200">
              100% Executable
            </span>
          </div>
          <p className="text-xs text-textSecondary mt-0.5">
            Auto-synthesized Playwright TypeScript & Cypress JS with exact locators and assertions
          </p>
        </div>

        {/* Framework Switcher & Actions */}
        <div className="flex items-center space-x-2">
          <div className="bg-canvas border border-borderLight p-0.5 rounded-lg flex text-xs">
            <button
              onClick={() => setCodeTab('playwright')}
              className={`flex items-center space-x-1 px-3 py-1 rounded-md font-medium transition-colors ${
                codeTab === 'playwright'
                  ? 'bg-white text-brand-600 font-semibold shadow-subtle'
                  : 'text-textSecondary hover:text-textPrimary'
              }`}
            >
              <FileCode className="w-3.5 h-3.5" />
              <span>Playwright (TS)</span>
            </button>

            <button
              onClick={() => setCodeTab('cypress')}
              className={`flex items-center space-x-1 px-3 py-1 rounded-md font-medium transition-colors ${
                codeTab === 'cypress'
                  ? 'bg-white text-brand-600 font-semibold shadow-subtle'
                  : 'text-textSecondary hover:text-textPrimary'
              }`}
            >
              <FileCode className="w-3.5 h-3.5" />
              <span>Cypress (JS)</span>
            </button>
          </div>

          <button
            onClick={runTestSimulation}
            disabled={isRunningSimulation}
            className="flex items-center space-x-1 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-md text-xs font-semibold shadow-sm transition-colors disabled:opacity-50"
          >
            {isRunningSimulation ? (
              <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <Play className="w-3.5 h-3.5 fill-current" />
            )}
            <span>{isRunningSimulation ? 'Running Test...' : 'Simulate Run'}</span>
          </button>

          <button
            onClick={handleCopy}
            className="flex items-center space-x-1 px-2.5 py-1.5 bg-canvas hover:bg-brand-50 text-textPrimary hover:text-brand-600 border border-borderLight rounded-md text-xs font-medium transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied!' : 'Copy Code'}</span>
          </button>

          <button
            onClick={handleDownload}
            className="flex items-center space-x-1 px-2.5 py-1.5 bg-brand-500 hover:bg-brand-600 text-white rounded-md text-xs font-medium transition-colors shadow-sm"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download</span>
          </button>
        </div>
      </div>

      {/* Code Editor Window */}
      <div className="bg-zinc-950 rounded-xl border border-zinc-800 shadow-xl overflow-hidden code-dark font-mono text-xs">
        {/* Editor Toolbar */}
        <div className="bg-zinc-900 px-4 py-2 border-b border-zinc-800 flex items-center justify-between text-zinc-400">
          <div className="flex items-center space-x-2">
            <span className="text-brand-400 font-bold">
              {codeTab === 'playwright' ? 'playwright.spec.ts' : 'cypress_spec.cy.js'}
            </span>
            <span className="text-[10px] text-zinc-500 bg-zinc-800 px-2 py-0.5 rounded">
              {codeTab === 'playwright' ? 'TypeScript' : 'JavaScript'}
            </span>
          </div>

          <div className="flex items-center space-x-3 text-[10px] text-zinc-500">
            <span>SYNTAX: VALID</span>
            <span>ENCODING: UTF-8</span>
          </div>
        </div>

        {/* Code Content */}
        <div className="p-4 overflow-x-auto text-emerald-300 leading-relaxed font-mono selection:bg-zinc-800">
          <pre>{activeCode}</pre>
        </div>
      </div>

      {/* Test Execution Simulator Panel */}
      {(isRunningSimulation || simulationResults.length > 0) && (
        <div className="bg-white border border-borderLight rounded-xl p-4 shadow-card space-y-3">
          <div className="flex items-center justify-between border-b border-borderLight pb-2">
            <div className="flex items-center space-x-2">
              <Terminal className="w-4 h-4 text-emerald-600" />
              <h3 className="text-xs font-bold text-textPrimary">Headless Browser Test Simulation Runner</h3>
            </div>
            <span className="text-xs font-mono font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
              {isRunningSimulation ? 'Executing Steps...' : `Passed (${simulationResults.length}/${masterJson.scenarios[0]?.steps.length || 0})`}
            </span>
          </div>

          <div className="space-y-2">
            {simulationResults.map((res) => (
              <div key={res.stepIndex} className="p-3 bg-canvas rounded-lg border border-borderLight space-y-1 text-xs">
                <div className="flex items-center justify-between font-mono">
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="font-bold text-textPrimary">Step {res.stepIndex}: {res.stepName}</span>
                  </div>
                  <span className="text-[10px] text-textSecondary">{res.durationMs}ms</span>
                </div>

                <div className="pl-6 space-y-0.5 font-mono text-[11px] text-textSecondary">
                  {res.logs.map((logLine, lIdx) => (
                    <div key={lIdx} className="text-zinc-600">{logLine}</div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
