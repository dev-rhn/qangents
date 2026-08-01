import React, { useState } from 'react';
import { History, Search, Download, Trash2, ExternalLink, Globe, FileCode2 } from 'lucide-react';
import { SavedScan } from '../types/qagent';

interface HistoryLibraryProps {
  savedScans: SavedScan[];
  onOpenScan: (scan: SavedScan) => void;
  onClearHistory: () => void;
}

export const HistoryLibrary: React.FC<HistoryLibraryProps> = ({
  savedScans,
  onOpenScan,
  onClearHistory,
}) => {
  const [search, setSearch] = useState('');

  const filteredScans = savedScans.filter((s) => 
    s.url.toLowerCase().includes(search.toLowerCase()) ||
    s.title.toLowerCase().includes(search.toLowerCase()) ||
    s.pageType.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="bg-white border border-borderLight rounded-xl p-4 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <div className="flex items-center space-x-2">
            <div className="p-1.5 rounded-md bg-brand-100 text-brand-600">
              <History className="w-4 h-4" />
            </div>
            <h2 className="text-sm font-semibold text-textPrimary">Crawl History & Master IR Library</h2>
          </div>
          <p className="text-xs text-textSecondary mt-0.5">
            Archived scan sessions with Master JSON schemas, Playwright scripts, and Jira issue maps
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-2 text-textSecondary" />
            <input
              type="text"
              placeholder="Filter history..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-8 pr-3 py-1 bg-canvas border border-borderLight rounded-md text-xs text-textPrimary focus:outline-none focus:ring-1 focus:ring-brand-500 font-mono"
            />
          </div>

          <button
            onClick={onClearHistory}
            className="p-1.5 bg-canvas hover:bg-rose-50 text-textSecondary hover:text-rose-600 border border-borderLight rounded-md transition-colors"
            title="Clear History"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Scans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredScans.map((scan) => (
          <div
            key={scan.id}
            className="bg-white border border-borderLight rounded-xl p-4 shadow-card hover:shadow-md transition-all space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-canvas text-textSecondary border border-borderLight">
                {scan.timestamp}
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-50 text-emerald-700 font-bold border border-emerald-200">
                100% Coverage
              </span>
            </div>

            <div>
              <h3 className="text-sm font-bold text-textPrimary">{scan.title}</h3>
              <p className="font-mono text-xs text-brand-600 truncate">{scan.url}</p>
            </div>

            <div className="pt-2 border-t border-borderLight flex items-center justify-between text-xs font-mono">
              <span className="text-textSecondary">{scan.testCount} Test Scenarios</span>
              <button
                onClick={() => onOpenScan(scan)}
                className="flex items-center space-x-1 px-3 py-1 bg-brand-500 hover:bg-brand-600 text-white rounded text-xs font-semibold shadow-sm transition-colors"
              >
                <FileCode2 className="w-3.5 h-3.5" />
                <span>Open IR & Code</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
