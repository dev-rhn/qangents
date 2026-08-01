import React, { useState } from 'react';
import { 
  FileText, 
  Table, 
  Copy, 
  Download, 
  Check, 
  Sparkles, 
  Share2, 
  ExternalLink,
  Kanban
} from 'lucide-react';
import { MasterJsonIR } from '../types/qagent';
import { generateMarkdownDoc, generateCsvExport, generateJiraJson } from '../utils/generators';

interface ManualDocViewerProps {
  masterJson: MasterJsonIR;
}

export const ManualDocViewer: React.FC<ManualDocViewerProps> = ({ masterJson }) => {
  const [docTab, setDocTab] = useState<'markdown' | 'csv' | 'jira'>('markdown');
  const [copied, setCopied] = useState<boolean>(false);

  const markdownContent = generateMarkdownDoc(masterJson);
  const csvContent = generateCsvExport(masterJson);
  const jiraObject = generateJiraJson(masterJson);

  const getCurrentTextToCopy = () => {
    if (docTab === 'markdown') return markdownContent;
    if (docTab === 'csv') return csvContent;
    return JSON.stringify(jiraObject, null, 2);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(getCurrentTextToCopy());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    let filename = `qagent-doc-${masterJson.metadata.pageType.toLowerCase().replace(/\s+/g, '-')}`;
    let content = getCurrentTextToCopy();
    let type = 'text/markdown';

    if (docTab === 'markdown') {
      filename += '.md';
      type = 'text/markdown';
    } else if (docTab === 'csv') {
      filename += '.csv';
      type = 'text/csv';
    } else {
      filename += '-jira.json';
      type = 'application/json';
    }

    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      {/* Header & Sub-tab Bar */}
      <div className="bg-white border border-borderLight rounded-xl p-4 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <div className="flex items-center space-x-2">
            <div className="p-1.5 rounded-md bg-brand-100 text-brand-600">
              <FileText className="w-4 h-4" />
            </div>
            <h2 className="text-sm font-semibold text-textPrimary">Output A: Manual QA Test Documentation</h2>
          </div>
          <p className="text-xs text-textSecondary mt-0.5">
            Compiled from Master JSON IR for Manual Testers, TestRail, CSV spreadsheets, or Jira Cloud import
          </p>
        </div>

        {/* Format Tabs & Actions */}
        <div className="flex items-center space-x-2">
          <div className="bg-canvas border border-borderLight p-0.5 rounded-lg flex text-xs">
            <button
              onClick={() => setDocTab('markdown')}
              className={`flex items-center space-x-1 px-3 py-1 rounded-md font-medium transition-colors ${
                docTab === 'markdown'
                  ? 'bg-white text-brand-600 font-semibold shadow-subtle'
                  : 'text-textSecondary hover:text-textPrimary'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Markdown (.md)</span>
            </button>

            <button
              onClick={() => setDocTab('csv')}
              className={`flex items-center space-x-1 px-3 py-1 rounded-md font-medium transition-colors ${
                docTab === 'csv'
                  ? 'bg-white text-brand-600 font-semibold shadow-subtle'
                  : 'text-textSecondary hover:text-textPrimary'
              }`}
            >
              <Table className="w-3.5 h-3.5" />
              <span>CSV Table (.csv)</span>
            </button>

            <button
              onClick={() => setDocTab('jira')}
              className={`flex items-center space-x-1 px-3 py-1 rounded-md font-medium transition-colors ${
                docTab === 'jira'
                  ? 'bg-white text-brand-600 font-semibold shadow-subtle'
                  : 'text-textSecondary hover:text-textPrimary'
              }`}
            >
              <Kanban className="w-3.5 h-3.5" />
              <span>Jira JSON</span>
            </button>
          </div>

          <button
            onClick={handleCopy}
            className="flex items-center space-x-1 px-2.5 py-1.5 bg-canvas hover:bg-brand-50 text-textPrimary hover:text-brand-600 border border-borderLight rounded-md text-xs font-medium transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied!' : 'Copy Content'}</span>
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

      {/* Content Panels */}
      {docTab === 'markdown' && (
        <div className="bg-white border border-borderLight rounded-xl p-6 shadow-card space-y-4 text-xs font-sans">
          <div className="prose prose-slate max-w-none space-y-4">
            <div className="p-4 bg-canvas rounded-lg border border-borderLight font-mono">
              <pre className="whitespace-pre-wrap leading-relaxed text-textPrimary">{markdownContent}</pre>
            </div>
          </div>
        </div>
      )}

      {docTab === 'csv' && (
        <div className="bg-white border border-borderLight rounded-xl overflow-hidden shadow-card">
          <div className="p-3 bg-canvas border-b border-borderLight flex items-center justify-between text-xs">
            <span className="font-mono text-textSecondary font-medium">CSV Grid Preview ({masterJson.scenarios.length} Rows)</span>
            <span className="text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">Ready for Excel / TestRail</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono">
              <thead className="bg-canvas border-b border-borderLight text-[10px] text-textSecondary uppercase">
                <tr>
                  <th className="px-4 py-2.5">Test ID</th>
                  <th className="px-4 py-2.5">Scenario Title</th>
                  <th className="px-4 py-2.5">Category</th>
                  <th className="px-4 py-2.5">Priority</th>
                  <th className="px-4 py-2.5">Steps Count</th>
                  <th className="px-4 py-2.5">Tags</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-borderLight">
                {masterJson.scenarios.map((sc) => (
                  <tr key={sc.scenarioId} className="hover:bg-canvas/60">
                    <td className="px-4 py-2.5 font-bold text-brand-600">{sc.scenarioId}</td>
                    <td className="px-4 py-2.5 font-sans font-medium text-textPrimary">{sc.title}</td>
                    <td className="px-4 py-2.5">
                      <span className="px-2 py-0.5 rounded text-[10px] bg-canvas border border-borderLight text-textSecondary">
                        {sc.category}
                      </span>
                    </td>
                    <td className="px-4 py-2.5 font-bold text-textPrimary">{sc.priority}</td>
                    <td className="px-4 py-2.5 text-center text-textSecondary">{sc.steps.length}</td>
                    <td className="px-4 py-2.5 text-textSecondary">{sc.tags.join(', ')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {docTab === 'jira' && (
        <div className="bg-zinc-950 rounded-xl border border-zinc-800 p-4 font-mono text-xs text-amber-300 code-dark overflow-x-auto shadow-xl">
          <div className="pb-2 border-b border-zinc-800 mb-3 flex items-center justify-between text-zinc-400">
            <span>Jira REST API Bulk Issue Payload Schema</span>
            <span className="text-zinc-500">FORMAT: JIRA-JSON-v2</span>
          </div>
          <pre>{JSON.stringify(jiraObject, null, 2)}</pre>
        </div>
      )}
    </div>
  );
};
