import React, { useState } from 'react';
import { Globe, Play, SlidersHorizontal, Sparkles, Check, ChevronDown, Monitor, Smartphone, Tablet, ShieldAlert } from 'lucide-react';
import { CrawlConfig } from '../types/qagent';
import { SAMPLE_PRESETS } from '../data/mockData';

interface UrlInputBarProps {
  onStartCrawl: (config: CrawlConfig) => void;
  isCrawling: boolean;
  selectedModel: string;
}

export const UrlInputBar: React.FC<UrlInputBarProps> = ({
  onStartCrawl,
  isCrawling,
  selectedModel,
}) => {
  const [url, setUrl] = useState('https://checkout.acme-shop.io/cart/checkout');
  const [showConfig, setShowConfig] = useState(false);
  
  // Config state
  const [viewport, setViewport] = useState<'Desktop (1920x1080)' | 'Mobile (iPhone 15)' | 'Tablet (iPad Pro)'>('Desktop (1920x1080)');
  const [testFocus, setTestFocus] = useState<('Positive Scenarios' | 'Negative & Validation' | 'Edge Cases & Security' | 'Accessibility (A11y)')[]>([
    'Positive Scenarios',
    'Negative & Validation',
    'Edge Cases & Security',
    'Accessibility (A11y)'
  ]);
  const [crawlDepth, setCrawlDepth] = useState<number>(2);
  const [simulateAuth, setSimulateAuth] = useState<boolean>(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;

    onStartCrawl({
      targetUrl: url.trim(),
      viewport,
      testFocus,
      crawlDepth,
      simulateAuth,
      engineModel: selectedModel as any,
    });
  };

  const handleSelectPreset = (presetUrl: string) => {
    setUrl(presetUrl);
  };

  const toggleFocusOption = (option: 'Positive Scenarios' | 'Negative & Validation' | 'Edge Cases & Security' | 'Accessibility (A11y)') => {
    if (testFocus.includes(option)) {
      if (testFocus.length > 1) {
        setTestFocus(testFocus.filter(item => item !== option));
      }
    } else {
      setTestFocus([...testFocus, option]);
    }
  };

  return (
    <div className="bg-white border border-borderLight rounded-xl p-4 shadow-card space-y-3">
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="p-1.5 rounded-md bg-brand-100 text-brand-600">
              <Globe className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-textPrimary">Target Web Application Recon</h2>
              <p className="text-xs text-textSecondary">Enter target URL to generate Master JSON IR and dual QA outputs</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowConfig(!showConfig)}
            className={`flex items-center space-x-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium border transition-colors ${
              showConfig 
                ? 'bg-brand-50 border-brand-300 text-brand-600' 
                : 'bg-canvas border-borderLight text-textSecondary hover:text-textPrimary'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Recon Settings</span>
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showConfig ? 'rotate-180' : ''}`} />
          </button>
        </div>

        {/* Input Bar */}
        <div className="flex flex-col sm:flex-row items-stretch gap-2">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-textSecondary">
              <span className="font-mono text-xs text-textSecondary">https://</span>
            </div>
            <input
              type="text"
              value={url.replace(/^https?:\/\//, '')}
              onChange={(e) => setUrl(e.target.value.startsWith('http') ? e.target.value : `https://${e.target.value}`)}
              placeholder="checkout.acme-shop.io/cart/checkout"
              className="w-full pl-16 pr-4 py-2.5 bg-canvas border border-borderLight rounded-lg text-xs font-mono text-textPrimary placeholder:text-textSecondary/60 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all"
              required
            />
          </div>

          <button
            type="submit"
            disabled={isCrawling}
            className="flex items-center justify-center space-x-2 bg-brand-500 hover:bg-brand-600 text-white font-semibold text-xs px-5 py-2.5 rounded-lg shadow-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed shrink-0 transform active:scale-95"
          >
            {isCrawling ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Analyzing & Crawling...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 fill-current" />
                <span>Run Recon & Generate Test Suite</span>
              </>
            )}
          </button>
        </div>

        {/* Quick Presets row */}
        <div className="flex items-center space-x-2 pt-1 text-xs">
          <span className="text-textSecondary font-medium text-[11px]">Demo Presets:</span>
          <div className="flex flex-wrap items-center gap-1.5">
            {SAMPLE_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleSelectPreset(preset.url)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-mono border transition-all ${
                  url === preset.url
                    ? 'bg-brand-100 text-brand-700 border-brand-300 font-semibold'
                    : 'bg-canvas text-textSecondary hover:text-textPrimary border-borderLight hover:border-brand-200'
                }`}
              >
                {preset.name}
              </button>
            ))}
          </div>
        </div>

        {/* Advanced Recon Settings Drawer */}
        {showConfig && (
          <div className="pt-3 border-t border-borderLight grid grid-cols-1 md:grid-cols-3 gap-4 text-xs bg-canvas/60 p-3 rounded-lg">
            {/* Viewport Select */}
            <div className="space-y-1.5">
              <label className="font-semibold text-textPrimary flex items-center space-x-1">
                <Monitor className="w-3.5 h-3.5 text-brand-500" />
                <span>Viewport Resolution</span>
              </label>
              <div className="space-y-1">
                {[
                  { label: 'Desktop (1920x1080)', icon: Monitor },
                  { label: 'Mobile (iPhone 15)', icon: Smartphone },
                  { label: 'Tablet (iPad Pro)', icon: Tablet },
                ].map((vp) => {
                  const Icon = vp.icon;
                  const isSelected = viewport === vp.label;
                  return (
                    <button
                      key={vp.label}
                      type="button"
                      onClick={() => setViewport(vp.label as any)}
                      className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded border text-left transition-colors ${
                        isSelected
                          ? 'bg-white border-brand-400 text-brand-700 font-medium shadow-subtle'
                          : 'bg-transparent border-borderLight text-textSecondary hover:text-textPrimary'
                      }`}
                    >
                      <div className="flex items-center space-x-2">
                        <Icon className="w-3.5 h-3.5" />
                        <span>{vp.label}</span>
                      </div>
                      {isSelected && <Check className="w-3.5 h-3.5 text-brand-500" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Test Focus Checkboxes */}
            <div className="space-y-1.5">
              <label className="font-semibold text-textPrimary flex items-center space-x-1">
                <ShieldAlert className="w-3.5 h-3.5 text-brand-500" />
                <span>Analysis Focus Scope</span>
              </label>
              <div className="space-y-1">
                {[
                  'Positive Scenarios',
                  'Negative & Validation',
                  'Edge Cases & Security',
                  'Accessibility (A11y)'
                ].map((option) => {
                  const isChecked = testFocus.includes(option as any);
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => toggleFocusOption(option as any)}
                      className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded border text-left transition-colors ${
                        isChecked
                          ? 'bg-white border-brand-400 text-brand-700 font-medium shadow-subtle'
                          : 'bg-transparent border-borderLight text-textSecondary opacity-60'
                      }`}
                    >
                      <span>{option}</span>
                      <div className={`w-3.5 h-3.5 rounded flex items-center justify-center border ${isChecked ? 'bg-brand-500 border-brand-500 text-white' : 'border-borderLight'}`}>
                        {isChecked && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Crawl Depth & Auth */}
            <div className="space-y-3">
              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <label className="font-semibold text-textPrimary">Crawl Depth Limit</label>
                  <span className="font-mono text-brand-600 font-bold">{crawlDepth} Level(s)</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={crawlDepth}
                  onChange={(e) => setCrawlDepth(parseInt(e.target.value))}
                  className="w-full accent-brand-500 cursor-pointer"
                />
                <p className="text-[11px] text-textSecondary">Depth 1 = Current URL; Depth 2 = Sub-forms & Checkout steps</p>
              </div>

              <div className="pt-2 border-t border-borderLight flex items-center justify-between">
                <div>
                  <span className="font-semibold text-textPrimary block">Simulated Session Auth</span>
                  <span className="text-[10px] text-textSecondary">Inject test JWT / cookie context</span>
                </div>
                <button
                  type="button"
                  onClick={() => setSimulateAuth(!simulateAuth)}
                  className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                    simulateAuth ? 'bg-brand-500' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                      simulateAuth ? 'translate-x-4' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};
