import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Sidebar, ActiveTab } from './components/Sidebar';
import { FooterBar } from './components/FooterBar';
import { UrlInputBar } from './components/UrlInputBar';
import { LiveReconVisualizer } from './components/LiveReconVisualizer';
import { MasterJsonViewer } from './components/MasterJsonViewer';
import { ManualDocViewer } from './components/ManualDocViewer';
import { AutomationCodeGenerator } from './components/AutomationCodeGenerator';
import { VisualSnapshotMap } from './components/VisualSnapshotMap';
import { DashboardOverview } from './components/DashboardOverview';
import { HistoryLibrary } from './components/HistoryLibrary';
import { ApiIntegrationsModal } from './components/ApiIntegrationsModal';

import { CrawlConfig, CrawlLog, MasterJsonIR, SavedScan } from './types/qagent';
import { SAMPLE_PRESETS, INITIAL_SAVED_SCANS } from './data/mockData';
import { generateMasterJsonFromUrl } from './utils/generators';

export function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('overview');
  const [selectedModel, setSelectedModel] = useState<string>('Gemma-2-9b-IT');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);

  // Master JSON IR state
  const [masterJson, setMasterJson] = useState<MasterJsonIR>(SAMPLE_PRESETS[0].masterJson);
  const [savedScans, setSavedScans] = useState<SavedScan[]>(INITIAL_SAVED_SCANS);

  // Crawl execution state
  const [isCrawling, setIsCrawling] = useState<boolean>(false);
  const [crawlLogs, setCrawlLogs] = useState<CrawlLog[]>([]);
  const [crawlPhase, setCrawlPhase] = useState<'CRAWL' | 'INTENT' | 'IR_GEN' | 'SYNTHESIS' | 'COMPLETE'>('COMPLETE');
  const [progressPercentage, setProgressPercentage] = useState<number>(100);

  const handleStartCrawl = (config: CrawlConfig) => {
    setIsCrawling(true);
    setCrawlLogs([]);
    setCrawlPhase('CRAWL');
    setProgressPercentage(10);
    setActiveTab('recon');

    const logsList: Omit<CrawlLog, 'id' | 'timestamp'>[] = [
      { phase: 'CRAWL', level: 'info', message: `Initializing Playwright Headless Chrome browser session...`, details: `Viewport: ${config.viewport}` },
      { phase: 'CRAWL', level: 'info', message: `Navigating to target endpoint: ${config.targetUrl}`, details: `Crawl depth limit: ${config.crawlDepth}` },
      { phase: 'CRAWL', level: 'success', message: `HTTP 200 OK received. Capturing DOM accessibility tree & visual DOM snapshot.`, details: `48 DOM nodes detected` },
      { phase: 'INTENT', level: 'info', message: `Gemma-2-9b Engine: Classifying semantic intent of page components...` },
      { phase: 'INTENT', level: 'success', message: `Intent identified: E-Commerce Checkout with Stripe Payment Iframe.`, details: `Interactive inputs: 6` },
      { phase: 'IR_GEN', level: 'info', message: `Generating Master JSON Intermediate Representation (IR)...` },
      { phase: 'IR_GEN', level: 'success', message: `Synthesized 4 test scenarios: 1 Positive, 1 Negative, 1 Edge Case, 1 Security/A11y.` },
      { phase: 'SYNTHESIS', level: 'info', message: `Compiling Output A (Markdown/CSV/Jira) and Output B (Playwright TS & Cypress JS)...` },
      { phase: 'SYNTHESIS', level: 'success', message: `Dual Output Synthesis complete! Master JSON IR ready.` }
    ];

    let currentLogIdx = 0;
    const interval = setInterval(() => {
      if (currentLogIdx < logsList.length) {
        const item = logsList[currentLogIdx];
        const newLog: CrawlLog = {
          id: `log-${Date.now()}-${currentLogIdx}`,
          timestamp: new Date().toLocaleTimeString(),
          ...item
        };

        setCrawlLogs(prev => [...prev, newLog]);

        if (item.phase === 'CRAWL') {
          setCrawlPhase('CRAWL');
          setProgressPercentage(25);
        } else if (item.phase === 'INTENT') {
          setCrawlPhase('INTENT');
          setProgressPercentage(50);
        } else if (item.phase === 'IR_GEN') {
          setCrawlPhase('IR_GEN');
          setProgressPercentage(75);
        } else if (item.phase === 'SYNTHESIS') {
          setCrawlPhase('SYNTHESIS');
          setProgressPercentage(95);
        }

        currentLogIdx++;
      } else {
        clearInterval(interval);
        setIsCrawling(false);
        setCrawlPhase('COMPLETE');
        setProgressPercentage(100);

        // Generate or load new Master IR
        const newIR = generateMasterJsonFromUrl(
          config.targetUrl,
          config.viewport,
          config.engineModel,
          config.crawlDepth
        );
        setMasterJson(newIR);

        // Add to saved scans history
        const newScan: SavedScan = {
          id: `scan-${Date.now()}`,
          url: config.targetUrl,
          title: newIR.metadata.pageTitle,
          pageType: newIR.metadata.pageType,
          timestamp: 'Just now',
          testCount: newIR.scenarios.length,
          coverage: 100,
          masterJson: newIR,
          status: 'Completed'
        };
        setSavedScans(prev => [newScan, ...prev]);
      }
    }, 600);
  };

  const handleSelectPreset = (presetId: string) => {
    const found = SAMPLE_PRESETS.find(p => p.id === presetId);
    if (found) {
      setMasterJson(found.masterJson);
      setActiveTab('master-ir');
    }
  };

  const handleOpenScan = (scan: SavedScan) => {
    setMasterJson(scan.masterJson);
    setActiveTab('master-ir');
  };

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-textPrimary">
      {/* Top Navbar */}
      <Navbar
        onOpenNewCrawl={() => setActiveTab('recon')}
        selectedModel={selectedModel}
        onChangeModel={setSelectedModel}
        onSelectPreset={handleSelectPreset}
      />

      {/* Main Body with Fixed Sidebar */}
      <div className="flex-1 flex overflow-hidden">
        <Sidebar
          activeTab={activeTab}
          onTabChange={setActiveTab}
          isCollapsed={isSidebarCollapsed}
          onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          testCount={masterJson.scenarios.length}
        />

        {/* Main Content Workspace */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 max-w-7xl mx-auto w-full">
          {activeTab === 'overview' && (
            <DashboardOverview
              onStartNewCrawl={() => setActiveTab('recon')}
              onSelectPreset={handleSelectPreset}
              savedScans={savedScans}
              onOpenScan={handleOpenScan}
            />
          )}

          {activeTab === 'recon' && (
            <div className="space-y-6">
              <UrlInputBar
                onStartCrawl={handleStartCrawl}
                isCrawling={isCrawling}
                selectedModel={selectedModel}
              />
              <LiveReconVisualizer
                logs={crawlLogs}
                currentPhase={crawlPhase}
                progressPercentage={progressPercentage}
                onViewOutput={(tab) => setActiveTab(tab)}
                targetUrl={masterJson.metadata.url}
              />
            </div>
          )}

          {activeTab === 'master-ir' && (
            <MasterJsonViewer
              masterJson={masterJson}
              onUpdateMasterJson={setMasterJson}
            />
          )}

          {activeTab === 'manual-docs' && (
            <ManualDocViewer masterJson={masterJson} />
          )}

          {activeTab === 'automation-code' && (
            <AutomationCodeGenerator masterJson={masterJson} />
          )}

          {activeTab === 'visual-snapshot' && (
            <VisualSnapshotMap masterJson={masterJson} />
          )}

          {activeTab === 'history' && (
            <HistoryLibrary
              savedScans={savedScans}
              onOpenScan={handleOpenScan}
              onClearHistory={() => setSavedScans([])}
            />
          )}

          {activeTab === 'api-integrations' && (
            <ApiIntegrationsModal />
          )}
        </main>
      </div>

      {/* Fixed Bottom Footer Bar */}
      <FooterBar selectedModel={selectedModel} url={masterJson.metadata.url} />
    </div>
  );
}
