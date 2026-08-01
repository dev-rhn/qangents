import React, { useState } from 'react';
import { Webhook, Kanban, GitPullRequest, Key, Check, Copy, Sparkles, ExternalLink } from 'lucide-react';

export const ApiIntegrationsModal: React.FC = () => {
  const [apiKey, setApiKey] = useState('qag_live_9f82a177c3e9812a04821');
  const [copiedKey, setCopiedKey] = useState(false);

  const handleCopyKey = () => {
    navigator.clipboard.writeText(apiKey);
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 2000);
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="bg-white border border-borderLight rounded-xl p-4 shadow-card">
        <div className="flex items-center space-x-2">
          <div className="p-1.5 rounded-md bg-brand-100 text-brand-600">
            <Webhook className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-textPrimary">Integrations, CI/CD Triggers & REST API</h2>
            <p className="text-xs text-textSecondary">Sync test suites directly with Jira, GitHub Actions, or trigger via cURL</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Jira Cloud Card */}
        <div className="bg-white border border-borderLight rounded-xl p-4 shadow-card space-y-3">
          <div className="flex items-center space-x-2 text-blue-600">
            <Kanban className="w-5 h-5" />
            <h3 className="font-bold text-sm text-textPrimary">Jira Cloud Sync</h3>
          </div>
          <p className="text-xs text-textSecondary">
            Automatically create 'Test' issue types in your Jira Software backlog on every URL crawl.
          </p>
          <div className="p-2.5 bg-canvas rounded border border-borderLight font-mono text-[11px] text-textPrimary">
            Status: <span className="text-emerald-600 font-bold">Connected (Domain: acme.atlassian.net)</span>
          </div>
          <button className="w-full py-1.5 bg-canvas hover:bg-brand-50 text-brand-700 border border-brand-200 rounded text-xs font-bold transition-colors">
            Configure Jira Project Keys
          </button>
        </div>

        {/* GitHub Actions PR Trigger */}
        <div className="bg-white border border-borderLight rounded-xl p-4 shadow-card space-y-3">
          <div className="flex items-center space-x-2 text-purple-600">
            <GitPullRequest className="w-5 h-5" />
            <h3 className="font-bold text-sm text-textPrimary">GitHub Actions PR Bot</h3>
          </div>
          <p className="text-xs text-textSecondary">
            Auto-generate Playwright `.spec.ts` files and commit directly as a Pull Request in repository.
          </p>
          <div className="p-2.5 bg-canvas rounded border border-borderLight font-mono text-[11px] text-textPrimary">
            Repo: <span className="font-bold">acme-corp/e2e-test-suite</span>
          </div>
          <button className="w-full py-1.5 bg-canvas hover:bg-brand-50 text-brand-700 border border-brand-200 rounded text-xs font-bold transition-colors">
            Trigger Workflow Action
          </button>
        </div>

        {/* REST API Key */}
        <div className="bg-white border border-borderLight rounded-xl p-4 shadow-card space-y-3">
          <div className="flex items-center space-x-2 text-brand-500">
            <Key className="w-5 h-5" />
            <h3 className="font-bold text-sm text-textPrimary">REST API Key</h3>
          </div>
          <p className="text-xs text-textSecondary">
            Trigger automated crawls programmatically via POST `/api/v1/crawl`.
          </p>
          <div className="flex items-center justify-between p-2 bg-canvas rounded border border-borderLight font-mono text-xs text-textPrimary">
            <span className="truncate">{apiKey}</span>
            <button onClick={handleCopyKey} className="ml-2 text-brand-600">
              {copiedKey ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </div>

      {/* cURL Request Snippet */}
      <div className="bg-zinc-950 rounded-xl border border-zinc-800 p-4 font-mono text-xs text-emerald-400 code-dark space-y-2">
        <div className="text-zinc-400 font-bold border-b border-zinc-800 pb-2">
          cURL Programmatic Recon Trigger
        </div>
        <pre>{`curl -X POST https://api.qagents.io/v1/recon \\
  -H "Authorization: Bearer ${apiKey}" \\
  -H "Content-Type: application/json" \\
  -d '{
    "targetUrl": "https://checkout.acme-shop.io/cart/checkout",
    "engineModel": "Gemma-2-9b-IT",
    "outputs": ["master_json", "playwright_ts", "markdown_doc"]
  }'`}</pre>
      </div>
    </div>
  );
};
