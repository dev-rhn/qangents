import React, { useState } from 'react';
import { 
  FileCode2, 
  Copy, 
  Download, 
  Check, 
  Plus, 
  Filter, 
  Layers, 
  Search, 
  ChevronRight, 
  ChevronDown,
  ShieldCheck,
  Tag,
  Sparkles,
  Edit2,
  Trash2
} from 'lucide-react';
import { MasterJsonIR, TestScenario, TestCategory } from '../types/qagent';

interface MasterJsonViewerProps {
  masterJson: MasterJsonIR;
  onUpdateMasterJson: (updated: MasterJsonIR) => void;
}

export const MasterJsonViewer: React.FC<MasterJsonViewerProps> = ({
  masterJson,
  onUpdateMasterJson,
}) => {
  const [activeView, setActiveView] = useState<'interactive' | 'raw'>('interactive');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);
  const [expandedScenario, setExpandedScenario] = useState<string | null>(
    masterJson.scenarios[0]?.scenarioId || null
  );

  // New Scenario Modal state
  const [showAddModal, setShowAddModal] = useState<boolean>(false);
  const [newTitle, setNewTitle] = useState<string>('');
  const [newCategory, setNewCategory] = useState<TestCategory>('Positive');

  const filteredScenarios = masterJson.scenarios.filter((sc) => {
    const matchesCategory = selectedCategory === 'All' || sc.category === selectedCategory;
    const matchesSearch = 
      sc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sc.scenarioId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sc.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const handleCopyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(masterJson, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify(masterJson, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `qagent-master-ir-${masterJson.metadata.pageType.toLowerCase().replace(/\s+/g, '-')}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleAddScenario = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newScenario: TestScenario = {
      scenarioId: `TC-MAN-${Math.floor(100 + Math.random() * 900)}`,
      title: newTitle.trim(),
      category: newCategory,
      priority: 'P1 - High',
      description: `Custom user-defined scenario added to Master IR.`,
      precondition: `Target page loaded.`,
      steps: [
        {
          stepNumber: 1,
          action: 'click',
          targetSelector: 'button[data-testid="custom-action"]',
          expectedResult: 'Expected UI response triggered'
        }
      ],
      assertions: [
        {
          selector: '.notification',
          condition: 'toBeVisible',
          expectedValue: 'true'
        }
      ],
      tags: ['custom', newCategory.toLowerCase().replace(/\s+/g, '-')]
    };

    const updatedScenarios = [...masterJson.scenarios, newScenario];
    const updatedIR: MasterJsonIR = {
      ...masterJson,
      scenarios: updatedScenarios,
      coverageSummary: {
        ...masterJson.coverageSummary,
        positiveCount: updatedScenarios.filter(s => s.category === 'Positive').length,
        negativeCount: updatedScenarios.filter(s => s.category === 'Negative').length,
        edgeCaseCount: updatedScenarios.filter(s => s.category === 'Edge Case').length,
        securityA11yCount: updatedScenarios.filter(s => s.category === 'Security / A11y').length,
      }
    };

    onUpdateMasterJson(updatedIR);
    setNewTitle('');
    setShowAddModal(false);
  };

  const handleDeleteScenario = (scenarioId: string) => {
    const updatedScenarios = masterJson.scenarios.filter(s => s.scenarioId !== scenarioId);
    onUpdateMasterJson({
      ...masterJson,
      scenarios: updatedScenarios,
    });
  };

  return (
    <div className="space-y-4">
      {/* Header & Control Bar */}
      <div className="bg-white border border-borderLight rounded-xl p-4 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <div className="flex items-center space-x-2">
            <div className="p-1.5 rounded-md bg-brand-100 text-brand-600">
              <FileCode2 className="w-4 h-4" />
            </div>
            <h2 className="text-sm font-semibold text-textPrimary">Master JSON Intermediate Representation (IR)</h2>
            <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-canvas border border-borderLight text-brand-700 font-bold">
              Schema v{masterJson.version}
            </span>
          </div>
          <p className="text-xs text-textSecondary mt-0.5">
            Single source of truth feeding both Manual QA Docs & Executable Automation Code
          </p>
        </div>

        {/* View Toggle & Actions */}
        <div className="flex items-center space-x-2">
          <div className="bg-canvas border border-borderLight p-0.5 rounded-lg flex text-xs">
            <button
              onClick={() => setActiveView('interactive')}
              className={`px-3 py-1 rounded-md font-medium transition-colors ${
                activeView === 'interactive'
                  ? 'bg-white text-brand-600 font-semibold shadow-subtle'
                  : 'text-textSecondary hover:text-textPrimary'
              }`}
            >
              Interactive Tree
            </button>
            <button
              onClick={() => setActiveView('raw')}
              className={`px-3 py-1 rounded-md font-medium transition-colors ${
                activeView === 'raw'
                  ? 'bg-white text-brand-600 font-semibold shadow-subtle'
                  : 'text-textSecondary hover:text-textPrimary'
              }`}
            >
              Raw Schema JSON
            </button>
          </div>

          <button
            onClick={handleCopyJson}
            className="flex items-center space-x-1 px-2.5 py-1.5 bg-canvas hover:bg-brand-50 text-textPrimary hover:text-brand-600 border border-borderLight rounded-md text-xs font-medium transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied!' : 'Copy IR'}</span>
          </button>

          <button
            onClick={handleDownloadJson}
            className="flex items-center space-x-1 px-2.5 py-1.5 bg-brand-500 hover:bg-brand-600 text-white rounded-md text-xs font-medium transition-colors shadow-sm"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export .json</span>
          </button>
        </div>
      </div>

      {activeView === 'interactive' ? (
        <div className="space-y-4">
          {/* Metadata Summary Banner */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white border border-borderLight rounded-xl p-3 text-xs shadow-card">
            <div>
              <span className="text-[10px] text-textSecondary uppercase font-mono block">Target URL</span>
              <span className="font-mono font-semibold text-textPrimary truncate block" title={masterJson.metadata.url}>
                {masterJson.metadata.url}
              </span>
            </div>
            <div>
              <span className="text-[10px] text-textSecondary uppercase font-mono block">Page Category</span>
              <span className="font-medium text-brand-700">{masterJson.metadata.pageType}</span>
            </div>
            <div>
              <span className="text-[10px] text-textSecondary uppercase font-mono block">Interactive Nodes</span>
              <span className="font-mono font-bold text-textPrimary">{masterJson.elements.length} Elements</span>
            </div>
            <div>
              <span className="text-[10px] text-textSecondary uppercase font-mono block">Automation Coverage</span>
              <span className="font-mono font-bold text-emerald-600">
                {masterJson.coverageSummary.automationCoveragePercentage}% E2E Ready
              </span>
            </div>
          </div>

          {/* Filter & Search Toolbar */}
          <div className="bg-white border border-borderLight rounded-xl p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-card">
            <div className="flex items-center space-x-1.5 overflow-x-auto text-xs pb-1 sm:pb-0">
              <span className="text-textSecondary text-[11px] font-medium mr-1 flex items-center gap-1">
                <Filter className="w-3 h-3" /> Filter:
              </span>
              {['All', 'Positive', 'Negative', 'Edge Case', 'Security / A11y'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-2.5 py-1 rounded-md font-mono text-[11px] transition-colors whitespace-nowrap ${
                    selectedCategory === cat
                      ? 'bg-brand-100 text-brand-700 border border-brand-300 font-semibold'
                      : 'bg-canvas text-textSecondary hover:text-textPrimary border border-borderLight'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex items-center space-x-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-2.5 top-2 text-textSecondary" />
                <input
                  type="text"
                  placeholder="Search scenarios or tags..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-8 pr-3 py-1 bg-canvas border border-borderLight rounded-md text-xs text-textPrimary focus:outline-none focus:ring-1 focus:ring-brand-500 font-mono"
                />
              </div>

              <button
                onClick={() => setShowAddModal(true)}
                className="flex items-center space-x-1 px-2.5 py-1 bg-brand-500 hover:bg-brand-600 text-white rounded-md text-xs font-semibold shadow-sm transition-colors whitespace-nowrap"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Scenario</span>
              </button>
            </div>
          </div>

          {/* Scenario Accordion Cards */}
          <div className="space-y-3">
            {filteredScenarios.map((sc) => {
              const isExpanded = expandedScenario === sc.scenarioId;
              let categoryBadge = 'bg-blue-50 text-blue-700 border-blue-200';
              if (sc.category === 'Negative') categoryBadge = 'bg-amber-50 text-amber-700 border-amber-200';
              if (sc.category === 'Edge Case') categoryBadge = 'bg-purple-50 text-purple-700 border-purple-200';
              if (sc.category === 'Security / A11y') categoryBadge = 'bg-rose-50 text-rose-700 border-rose-200';

              return (
                <div
                  key={sc.scenarioId}
                  className="bg-white border border-borderLight rounded-xl overflow-hidden shadow-card transition-all"
                >
                  {/* Scenario Card Header */}
                  <div
                    onClick={() => setExpandedScenario(isExpanded ? null : sc.scenarioId)}
                    className="p-3.5 flex items-center justify-between cursor-pointer hover:bg-canvas/60 transition-colors"
                  >
                    <div className="flex items-center space-x-3 min-w-0">
                      <ChevronRight className={`w-4 h-4 text-textSecondary transition-transform ${isExpanded ? 'rotate-90 text-brand-500' : ''}`} />
                      <span className="font-mono text-xs font-bold text-brand-600 bg-brand-50 px-2 py-0.5 rounded border border-brand-200">
                        {sc.scenarioId}
                      </span>
                      <h3 className="text-xs font-semibold text-textPrimary truncate">{sc.title}</h3>
                    </div>

                    <div className="flex items-center space-x-2 shrink-0">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-mono border ${categoryBadge}`}>
                        {sc.category}
                      </span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-canvas border border-borderLight text-textSecondary font-semibold">
                        {sc.priority}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteScenario(sc.scenarioId);
                        }}
                        className="p-1 text-textSecondary hover:text-rose-600 rounded hover:bg-rose-50 transition-colors"
                        title="Delete Scenario"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Expanded Scenario Details */}
                  {isExpanded && (
                    <div className="p-4 bg-canvas/30 border-t border-borderLight space-y-4 text-xs">
                      <p className="text-textSecondary leading-relaxed">{sc.description}</p>

                      {/* Steps Table */}
                      <div className="space-y-1.5">
                        <span className="font-mono text-[11px] font-semibold text-textPrimary uppercase tracking-wider block">
                          Execution Steps ({sc.steps.length})
                        </span>
                        <div className="bg-white border border-borderLight rounded-lg overflow-hidden">
                          <table className="w-full text-left text-xs">
                            <thead className="bg-canvas border-b border-borderLight font-mono text-[10px] text-textSecondary uppercase">
                              <tr>
                                <th className="px-3 py-1.5 w-12">#</th>
                                <th className="px-3 py-1.5 w-24">Action</th>
                                <th className="px-3 py-1.5">Target Selector</th>
                                <th className="px-3 py-1.5">Input Data</th>
                                <th className="px-3 py-1.5">Expected Result</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-borderLight font-mono">
                              {sc.steps.map((st) => (
                                <tr key={st.stepNumber} className="hover:bg-canvas/50">
                                  <td className="px-3 py-2 text-textSecondary">{st.stepNumber}</td>
                                  <td className="px-3 py-2 font-bold text-brand-600 uppercase">{st.action}</td>
                                  <td className="px-3 py-2 text-textPrimary font-semibold">{st.targetSelector}</td>
                                  <td className="px-3 py-2 text-amber-700">{st.inputData || '—'}</td>
                                  <td className="px-3 py-2 text-textSecondary font-sans">{st.expectedResult}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>

                      {/* Assertions Box */}
                      <div className="space-y-1.5">
                        <span className="font-mono text-[11px] font-semibold text-textPrimary uppercase tracking-wider block">
                          Assertions ({sc.assertions.length})
                        </span>
                        <div className="space-y-1">
                          {sc.assertions.map((ast, idx) => (
                            <div key={idx} className="bg-white p-2 rounded border border-borderLight font-mono text-xs flex items-center justify-between">
                              <span className="text-textPrimary font-semibold">{ast.selector}</span>
                              <span className="text-brand-600 font-bold">{ast.condition}</span>
                              <span className="text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                                "{ast.expectedValue}"
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Tags */}
                      <div className="flex items-center space-x-1 pt-1">
                        <Tag className="w-3 h-3 text-textSecondary" />
                        {sc.tags.map((tg) => (
                          <span key={tg} className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-canvas border border-borderLight text-textSecondary">
                            #{tg}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* Raw Code View */
        <div className="bg-zinc-950 rounded-xl border border-zinc-800 p-4 font-mono text-xs text-emerald-400 code-dark overflow-x-auto shadow-xl">
          <pre>{JSON.stringify(masterJson, null, 2)}</pre>
        </div>
      )}

      {/* Add Scenario Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl border border-borderLight p-5 w-full max-w-md space-y-4 shadow-popover">
            <h3 className="text-sm font-bold text-textPrimary">Add Custom Scenario to Master IR</h3>
            <form onSubmit={handleAddScenario} className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="font-semibold text-textPrimary">Scenario Title</label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g., Validate checkout button disables when cart is empty"
                  className="w-full p-2 bg-canvas border border-borderLight rounded-md text-textPrimary focus:outline-none focus:ring-1 focus:ring-brand-500"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-textPrimary">Category</label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as TestCategory)}
                  className="w-full p-2 bg-canvas border border-borderLight rounded-md text-textPrimary"
                >
                  <option value="Positive">Positive</option>
                  <option value="Negative">Negative</option>
                  <option value="Edge Case">Edge Case</option>
                  <option value="Security / A11y">Security / A11y</option>
                </select>
              </div>

              <div className="flex justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-3 py-1.5 rounded bg-canvas border border-borderLight text-textSecondary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded bg-brand-500 text-white font-semibold shadow-sm"
                >
                  Save to IR
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
