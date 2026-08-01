import React, { useState } from 'react';
import { Eye, MousePointer, Shield, Sparkles, Crosshair, CheckCircle2 } from 'lucide-react';
import { MasterJsonIR, InteractiveElement } from '../types/qagent';

interface VisualSnapshotMapProps {
  masterJson: MasterJsonIR;
}

export const VisualSnapshotMap: React.FC<VisualSnapshotMapProps> = ({ masterJson }) => {
  const [selectedElement, setSelectedElement] = useState<InteractiveElement | null>(
    masterJson.elements[0] || null
  );

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="bg-white border border-borderLight rounded-xl p-4 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <div className="flex items-center space-x-2">
            <div className="p-1.5 rounded-md bg-brand-100 text-brand-600">
              <Eye className="w-4 h-4" />
            </div>
            <h2 className="text-sm font-semibold text-textPrimary">Visual Snapshot & Interactive Node Inspector</h2>
          </div>
          <p className="text-xs text-textSecondary mt-0.5">
            Hover or click DOM bounding boxes to inspect ARIA labels, selectors, and linked IR test scenarios
          </p>
        </div>

        <div className="flex items-center space-x-2 text-xs">
          <span className="font-mono text-brand-700 bg-brand-50 px-2.5 py-1 rounded border border-brand-200 font-bold">
            {masterJson.elements.length} Nodes Mapped
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Left Interactive Page Mockup Canvas */}
        <div className="lg:col-span-2 bg-white border border-borderLight rounded-xl p-4 shadow-card space-y-3 relative overflow-hidden">
          <div className="flex items-center justify-between border-b border-borderLight pb-2 text-xs">
            <div className="flex items-center space-x-2 font-mono text-textSecondary">
              <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-amber-400"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-400"></div>
              <span className="ml-2 font-semibold text-textPrimary">{masterJson.metadata.url}</span>
            </div>
            <span className="font-mono text-[11px] text-brand-600 font-semibold bg-brand-50 px-2 py-0.5 rounded border border-brand-200">
              {masterJson.metadata.viewport}
            </span>
          </div>

          {/* Interactive Bounding Box DOM Canvas */}
          <div className="bg-canvas border border-borderLight rounded-lg p-6 min-h-[380px] relative font-sans space-y-6">
            <div className="text-center space-y-1">
              <h3 className="text-base font-bold text-textPrimary">{masterJson.metadata.pageTitle}</h3>
              <p className="text-xs text-textSecondary">Interactive Form Recon Canvas with Bounding Boxes</p>
            </div>

            {/* Elements Bounding Boxes List */}
            <div className="max-w-md mx-auto bg-white border border-borderLight rounded-xl p-5 shadow-card space-y-4 relative">
              {masterJson.elements.map((el) => {
                const isSelected = selectedElement?.id === el.id;
                return (
                  <div
                    key={el.id}
                    onClick={() => setSelectedElement(el)}
                    className={`p-3 rounded-lg border cursor-pointer transition-all relative ${
                      isSelected
                        ? 'border-brand-500 bg-brand-50/80 ring-2 ring-brand-500/30 shadow-sm'
                        : 'border-brand-200 hover:border-brand-400 bg-white hover:bg-canvas'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] font-bold text-brand-700 uppercase">
                        [{el.role}] {el.ariaLabel}
                      </span>
                      <span className="font-mono text-[9px] bg-canvas px-1.5 py-0.5 rounded border border-borderLight text-textSecondary">
                        {el.selector}
                      </span>
                    </div>

                    <div className="mt-1 font-mono text-xs text-textPrimary font-medium">
                      {el.sampleValue || `Sample Input Target`}
                    </div>

                    {/* Bounding box marker badge */}
                    <div className="absolute -top-2 -right-2 bg-brand-500 text-white font-mono text-[9px] px-1.5 py-0.2 rounded-full font-bold shadow-sm">
                      #{el.id}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Node Inspector Box */}
        <div className="bg-white border border-borderLight rounded-xl p-4 shadow-card space-y-4">
          <div className="flex items-center space-x-2 border-b border-borderLight pb-2">
            <Crosshair className="w-4 h-4 text-brand-500" />
            <h3 className="text-xs font-bold text-textPrimary">DOM Node Attribute Inspector</h3>
          </div>

          {selectedElement ? (
            <div className="space-y-3 text-xs">
              <div className="p-3 bg-brand-50 rounded-lg border border-brand-200 space-y-1">
                <span className="text-[10px] font-mono font-semibold text-brand-800 uppercase block">Selected Element</span>
                <span className="font-bold text-textPrimary text-sm">{selectedElement.ariaLabel}</span>
                <span className="text-textSecondary block text-[11px]">{selectedElement.description}</span>
              </div>

              <div className="space-y-1 font-mono text-xs">
                <span className="text-textSecondary text-[10px] uppercase font-bold block">Selector</span>
                <div className="p-2 bg-canvas border border-borderLight rounded text-brand-700 font-bold break-all">
                  {selectedElement.selector}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 font-mono text-xs">
                <div className="p-2 bg-canvas border border-borderLight rounded">
                  <span className="text-[10px] text-textSecondary uppercase block">Tag Name</span>
                  <span className="font-bold text-textPrimary">{selectedElement.tagName}</span>
                </div>
                <div className="p-2 bg-canvas border border-borderLight rounded">
                  <span className="text-[10px] text-textSecondary uppercase block">Role</span>
                  <span className="font-bold text-textPrimary">{selectedElement.role}</span>
                </div>
              </div>

              <div className="space-y-1 font-mono text-xs">
                <span className="text-textSecondary text-[10px] uppercase font-bold block">Bounding Box Coordinates</span>
                <div className="p-2 bg-canvas border border-borderLight rounded text-textPrimary">
                  X: {selectedElement.boundingBox.x}px | Y: {selectedElement.boundingBox.y}px | W: {selectedElement.boundingBox.width}px | H: {selectedElement.boundingBox.height}px
                </div>
              </div>

              {/* Linked Test Scenarios */}
              <div className="pt-2 border-t border-borderLight space-y-1.5">
                <span className="font-mono text-[10px] font-bold text-textPrimary uppercase block">Linked Master IR Scenarios</span>
                {masterJson.scenarios.map((sc) => (
                  <div key={sc.scenarioId} className="p-2 bg-canvas rounded border border-borderLight text-xs flex items-center justify-between">
                    <span className="font-mono font-bold text-brand-600 text-[11px]">{sc.scenarioId}</span>
                    <span className="text-textPrimary truncate ml-2 font-medium">{sc.title}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <p className="text-xs text-textSecondary italic">Click any interactive element box in the canvas to inspect.</p>
          )}
        </div>
      </div>
    </div>
  );
};
