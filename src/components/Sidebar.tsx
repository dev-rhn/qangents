import React from 'react';
import { 
  LayoutDashboard, 
  Globe, 
  FileCode2, 
  FileText, 
  Play, 
  Eye, 
  History, 
  Webhook, 
  ChevronLeft, 
  ChevronRight,
  Sparkles,
  Layers
} from 'lucide-react';

export type ActiveTab = 
  | 'overview' 
  | 'recon' 
  | 'master-ir' 
  | 'manual-docs' 
  | 'automation-code' 
  | 'visual-snapshot' 
  | 'history' 
  | 'api-integrations';

interface SidebarProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  testCount: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onTabChange,
  isCollapsed,
  onToggleCollapse,
  testCount,
}) => {
  const navItems = [
    {
      id: 'overview' as ActiveTab,
      label: 'Overview',
      icon: LayoutDashboard,
      badge: null,
    },
    {
      id: 'recon' as ActiveTab,
      label: 'Crawler & Recon',
      icon: Globe,
      badge: 'Live',
    },
    {
      id: 'master-ir' as ActiveTab,
      label: 'Master JSON IR Hub',
      icon: FileCode2,
      badge: `${testCount} Scenarios`,
    },
    {
      id: 'manual-docs' as ActiveTab,
      label: 'Manual QA Specs',
      icon: FileText,
      badge: 'MD/CSV/Jira',
    },
    {
      id: 'automation-code' as ActiveTab,
      label: 'Automation Generator',
      icon: Play,
      badge: 'Playwright/Cypress',
    },
    {
      id: 'visual-snapshot' as ActiveTab,
      label: 'Visual Inspector',
      icon: Eye,
      badge: null,
    },
    {
      id: 'history' as ActiveTab,
      label: 'Scan History',
      icon: History,
      badge: null,
    },
    {
      id: 'api-integrations' as ActiveTab,
      label: 'Integrations & API',
      icon: Webhook,
      badge: null,
    },
  ];

  return (
    <aside
      className={`bg-white border-r border-borderLight flex flex-col justify-between transition-all duration-200 z-20 shrink-0 ${
        isCollapsed ? 'w-16' : 'w-60'
      }`}
    >
      {/* Top Section */}
      <div className="py-3 px-2 space-y-1">
        <div className={`px-3 py-1.5 mb-2 flex items-center justify-between text-xs text-textSecondary uppercase font-mono tracking-wider font-semibold ${isCollapsed ? 'justify-center' : ''}`}>
          {!isCollapsed && <span>Navigation</span>}
          <button
            onClick={onToggleCollapse}
            className="p-1 rounded text-textSecondary hover:text-textPrimary hover:bg-canvas transition-colors"
            title={isCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
          >
            {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`w-full flex items-center ${
                  isCollapsed ? 'justify-center px-2 py-2.5' : 'justify-between px-3 py-2'
                } rounded-md text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-brand-100 text-brand-700 font-semibold border-l-2 border-brand-500 shadow-subtle'
                    : 'text-textSecondary hover:text-textPrimary hover:bg-canvas'
                }`}
                title={item.label}
              >
                <div className="flex items-center space-x-2.5 min-w-0">
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-brand-500' : 'text-textSecondary'}`} />
                  {!isCollapsed && <span className="truncate">{item.label}</span>}
                </div>

                {!isCollapsed && item.badge && (
                  <span
                    className={`ml-2 px-1.5 py-0.5 rounded text-[10px] font-mono shrink-0 font-medium ${
                      isActive
                        ? 'bg-brand-500 text-white'
                        : item.badge === 'Live'
                        ? 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                        : 'bg-canvas text-textSecondary border border-borderLight'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Card Info */}
      {!isCollapsed && (
        <div className="p-3 m-3 bg-canvas rounded-lg border border-borderLight text-xs space-y-2">
          <div className="flex items-center space-x-1.5 text-brand-600 font-medium font-mono">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Dual Generator Active</span>
          </div>
          <p className="text-[11px] text-textSecondary leading-relaxed">
            Master JSON IR outputs both Manual QA docs & Executable automation code simultaneously.
          </p>
        </div>
      )}
    </aside>
  );
};
