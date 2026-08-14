import React, { useState } from 'react';
import { Customer } from '../types';
import {
  Layers,
  ShieldAlert,
  Award,
  Eye,
  Activity,
  ArrowRight,
  TrendingDown,
  DollarSign,
  AlertTriangle,
  UserCheck
} from 'lucide-react';

interface RiskMatrixViewProps {
  customers: Customer[];
  onSelectCustomer: (customer: Customer) => void;
  onOpenAction: (customer: Customer) => void;
}

export const RiskMatrixView: React.FC<RiskMatrixViewProps> = ({
  customers,
  onSelectCustomer,
  onOpenAction,
}) => {
  const [selectedQuadrant, setSelectedQuadrant] = useState<'All' | 'Save Immediately' | 'Champions' | 'Evaluate' | 'Monitor'>('All');

  // Classify each customer into one of 4 quadrants:
  // Median MRR threshold: $150
  // Median Churn threshold: 50%
  const getQuadrant = (c: Customer): 'Save Immediately' | 'Champions' | 'Evaluate' | 'Monitor' => {
    const isHighValue = c.mrr >= 120 || c.monthlyCharges >= 120;
    const isHighRisk = c.churnProb >= 50;

    if (isHighValue && isHighRisk) return 'Save Immediately';
    if (isHighValue && !isHighRisk) return 'Champions';
    if (!isHighValue && isHighRisk) return 'Evaluate';
    return 'Monitor';
  };

  const saveImmediatelyList = customers.filter(c => getQuadrant(c) === 'Save Immediately');
  const championsList = customers.filter(c => getQuadrant(c) === 'Champions');
  const evaluateList = customers.filter(c => getQuadrant(c) === 'Evaluate');
  const monitorList = customers.filter(c => getQuadrant(c) === 'Monitor');

  const filteredCustomers = selectedQuadrant === 'All'
    ? customers
    : customers.filter(c => getQuadrant(c) === selectedQuadrant);

  if (customers.length === 0) {
    return (
      <div className="p-12 rounded-3xl bg-[#181818] border border-[#262626] text-center space-y-4 max-w-2xl mx-auto my-8">
        <div className="w-16 h-16 rounded-2xl bg-blue-500/10 text-[#3b82f6] flex items-center justify-center mx-auto">
          <Layers className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-black text-white">No Risk Matrix Data Available</h2>
        <p className="text-xs text-[#8e8d8a] max-w-md mx-auto">
          Upload a dataset to categorize accounts into Save Immediately, Champions, Evaluate, and Monitor quadrants.
        </p>
      </div>
    );
  }

  const totalMrrAtRisk = saveImmediatelyList.reduce((acc, c) => acc + c.mrr, 0) + evaluateList.reduce((acc, c) => acc + c.mrr, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-[#1c1b1b] border border-[#262626] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#3b82f6] uppercase tracking-wider mb-1">
            <Layers className="w-4 h-4" />
            <span>Strategic Portfolio Matrix</span>
          </div>
          <h2 className="text-xl font-black text-white">Customer Value vs. Churn Probability Matrix</h2>
          <p className="text-xs text-[#8e8d8a] mt-1">
            Segment your customer portfolio into 4 actionable quadrants based on financial value and ML churn risk.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="px-4 py-2 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-right">
            <p className="text-[10px] text-rose-400 font-bold uppercase">Critical Revenue Exposure</p>
            <p className="text-sm font-black text-rose-300">₹{(totalMrrAtRisk * 80).toLocaleString()} (${totalMrrAtRisk.toLocaleString()}/mo)</p>
          </div>
        </div>
      </div>

      {/* 4 Quadrant Interactive Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Quadrant 1: Save Immediately */}
        <div
          onClick={() => setSelectedQuadrant(selectedQuadrant === 'Save Immediately' ? 'All' : 'Save Immediately')}
          className={`p-5 rounded-3xl border transition-all cursor-pointer relative ${
            selectedQuadrant === 'Save Immediately'
              ? 'bg-rose-950/40 border-rose-500 shadow-lg shadow-rose-500/10 ring-2 ring-rose-500/30'
              : 'bg-[#1c1b1b] border-[#292929] hover:border-rose-500/50'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="w-8 h-8 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center">
              <ShieldAlert className="w-4 h-4" />
            </span>
            <span className="text-lg font-black text-rose-400">{saveImmediatelyList.length}</span>
          </div>
          <h3 className="text-sm font-black text-white mt-3">Save Immediately</h3>
          <p className="text-[11px] text-rose-300/80 mt-0.5">High Value + High Churn Risk</p>
          <div className="mt-3 pt-2.5 border-t border-rose-500/20 flex items-center justify-between text-[10px] font-bold text-rose-400">
            <span>Action: VP / Executive Outreach</span>
            <ArrowRight className="w-3 h-3" />
          </div>
        </div>

        {/* Quadrant 2: Champions */}
        <div
          onClick={() => setSelectedQuadrant(selectedQuadrant === 'Champions' ? 'All' : 'Champions')}
          className={`p-5 rounded-3xl border transition-all cursor-pointer relative ${
            selectedQuadrant === 'Champions'
              ? 'bg-emerald-950/40 border-emerald-500 shadow-lg shadow-emerald-500/10 ring-2 ring-emerald-500/30'
              : 'bg-[#1c1b1b] border-[#292929] hover:border-emerald-500/50'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <Award className="w-4 h-4" />
            </span>
            <span className="text-lg font-black text-emerald-400">{championsList.length}</span>
          </div>
          <h3 className="text-sm font-black text-white mt-3">Champions</h3>
          <p className="text-[11px] text-emerald-300/80 mt-0.5">High Value + Low Churn Risk</p>
          <div className="mt-3 pt-2.5 border-t border-emerald-500/20 flex items-center justify-between text-[10px] font-bold text-emerald-400">
            <span>Action: VIP Advisory & Cross-Sell</span>
            <ArrowRight className="w-3 h-3" />
          </div>
        </div>

        {/* Quadrant 3: Evaluate */}
        <div
          onClick={() => setSelectedQuadrant(selectedQuadrant === 'Evaluate' ? 'All' : 'Evaluate')}
          className={`p-5 rounded-3xl border transition-all cursor-pointer relative ${
            selectedQuadrant === 'Evaluate'
              ? 'bg-amber-950/40 border-amber-500 shadow-lg shadow-amber-500/10 ring-2 ring-amber-500/30'
              : 'bg-[#1c1b1b] border-[#292929] hover:border-amber-500/50'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
              <AlertTriangle className="w-4 h-4" />
            </span>
            <span className="text-lg font-black text-amber-400">{evaluateList.length}</span>
          </div>
          <h3 className="text-sm font-black text-white mt-3">Evaluate / Retain</h3>
          <p className="text-[11px] text-amber-300/80 mt-0.5">Low Value + High Churn Risk</p>
          <div className="mt-3 pt-2.5 border-t border-amber-500/20 flex items-center justify-between text-[10px] font-bold text-amber-400">
            <span>Action: Automated Discount Sequence</span>
            <ArrowRight className="w-3 h-3" />
          </div>
        </div>

        {/* Quadrant 4: Monitor */}
        <div
          onClick={() => setSelectedQuadrant(selectedQuadrant === 'Monitor' ? 'All' : 'Monitor')}
          className={`p-5 rounded-3xl border transition-all cursor-pointer relative ${
            selectedQuadrant === 'Monitor'
              ? 'bg-blue-950/40 border-[#3b82f6] shadow-lg shadow-blue-500/10 ring-2 ring-blue-500/30'
              : 'bg-[#1c1b1b] border-[#292929] hover:border-blue-500/50'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="w-8 h-8 rounded-xl bg-blue-500/20 text-[#3b82f6] flex items-center justify-center">
              <Eye className="w-4 h-4" />
            </span>
            <span className="text-lg font-black text-[#3b82f6]">{monitorList.length}</span>
          </div>
          <h3 className="text-sm font-black text-white mt-3">Monitor</h3>
          <p className="text-[11px] text-blue-300/80 mt-0.5">Low Value + Low Churn Risk</p>
          <div className="mt-3 pt-2.5 border-t border-blue-500/20 flex items-center justify-between text-[10px] font-bold text-[#3b82f6]">
            <span>Action: Organic Product Nurture</span>
            <ArrowRight className="w-3 h-3" />
          </div>
        </div>
      </div>

      {/* Visual Scatter Matrix & Filtered List */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Scatter Matrix Visual Canvas */}
        <div className="lg:col-span-6 p-6 rounded-3xl bg-[#1c1b1b] border border-[#262626] space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-black text-white flex items-center gap-2">
              <Activity className="w-4 h-4 text-[#3b82f6]" />
              <span>2D Portfolio Scatter Distribution</span>
            </h3>
            <span className="text-[11px] text-[#8e8d8a]">X: Monthly Value &bull; Y: Churn %</span>
          </div>

          <div className="relative w-full h-80 bg-[#141414] rounded-2xl border border-[#262626] p-4 flex flex-col justify-between overflow-hidden">
            {/* Grid Dividers (Center Crosshair) */}
            <div className="absolute inset-x-0 top-1/2 border-t border-dashed border-[#333]" />
            <div className="absolute inset-y-0 left-1/2 border-l border-dashed border-[#333]" />

            {/* Quadrant Background Watermarks */}
            <div className="absolute top-2 left-2 text-[10px] font-black text-amber-500/40 uppercase">
              Evaluate (Low $, High Risk)
            </div>
            <div className="absolute top-2 right-2 text-[10px] font-black text-rose-500/40 uppercase text-right">
              Save Immediately (High $, High Risk)
            </div>
            <div className="absolute bottom-2 left-2 text-[10px] font-black text-blue-500/40 uppercase">
              Monitor (Low $, Low Risk)
            </div>
            <div className="absolute bottom-2 right-2 text-[10px] font-black text-emerald-500/40 uppercase text-right">
              Champions (High $, Low Risk)
            </div>

            {/* Render Data Points */}
            <div className="relative w-full h-full">
              {customers.map((c) => {
                // X mapped from $20 - $400 (0% - 100%)
                const xPct = Math.min(95, Math.max(5, ((c.mrr - 20) / 380) * 100));
                // Y mapped from 0% - 100% Churn (inverted: top = 100% churn)
                const yPct = 100 - c.churnProb;

                const quad = getQuadrant(c);
                let colorClass = 'bg-blue-400 border-blue-200';
                if (quad === 'Save Immediately') colorClass = 'bg-rose-500 border-rose-300 shadow-rose-500/50';
                if (quad === 'Champions') colorClass = 'bg-emerald-400 border-emerald-200 shadow-emerald-500/50';
                if (quad === 'Evaluate') colorClass = 'bg-amber-400 border-amber-200 shadow-amber-500/50';

                return (
                  <div
                    key={c.id}
                    onClick={() => onSelectCustomer(c)}
                    style={{ left: `${xPct}%`, top: `${yPct}%` }}
                    className={`absolute w-3.5 h-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border shadow-md hover:scale-150 transition-transform cursor-pointer group ${colorClass}`}
                  >
                    <div className="hidden group-hover:block absolute bottom-full left-1/2 -translate-x-1/2 mb-2 p-2 rounded-xl bg-[#222] border border-[#444] text-[10px] text-white whitespace-nowrap z-30 shadow-xl pointer-events-none">
                      <p className="font-bold">{c.name} ({c.company})</p>
                      <p className="text-[#aaa]">${c.mrr}/mo &bull; {c.churnProb}% Churn Risk</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] text-[#8e8d8a]">
            <span>Low MRR ($0)</span>
            <span className="font-bold text-white">Monthly Revenue (MRR) →</span>
            <span>High MRR ($400+)</span>
          </div>
        </div>

        {/* Filtered Quadrant Customer Table */}
        <div className="lg:col-span-6 p-6 rounded-3xl bg-[#1c1b1b] border border-[#262626] space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-[#262626]">
              <div>
                <h3 className="text-sm font-black text-white">
                  {selectedQuadrant === 'All' ? 'All Accounts in Matrix' : `${selectedQuadrant} Accounts`}
                </h3>
                <p className="text-xs text-[#8e8d8a]">{filteredCustomers.length} accounts in this view</p>
              </div>

              {selectedQuadrant !== 'All' && (
                <button
                  onClick={() => setSelectedQuadrant('All')}
                  className="px-2.5 py-1 rounded-lg bg-[#252525] text-xs font-bold text-white hover:bg-[#303030] cursor-pointer"
                >
                  Show All
                </button>
              )}
            </div>

            <div className="mt-3 space-y-2 max-h-80 overflow-y-auto pr-1">
              {filteredCustomers.map((c) => {
                const quad = getQuadrant(c);
                return (
                  <div
                    key={c.id}
                    className="p-3 rounded-2xl bg-[#181818] border border-[#282828] hover:border-[#383838] flex items-center justify-between gap-3 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs ${
                        c.riskLevel === 'High' ? 'bg-rose-500/20 text-rose-400' : c.riskLevel === 'Medium' ? 'bg-amber-500/20 text-amber-400' : 'bg-emerald-500/20 text-emerald-400'
                      }`}>
                        {c.churnProb}%
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white">{c.name}</p>
                        <p className="text-[11px] text-[#8e8d8a]">{c.company} &bull; ${c.mrr}/mo &bull; {c.contractType}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onSelectCustomer(c)}
                        className="p-1.5 rounded-lg bg-[#252525] hover:bg-[#303030] text-xs font-bold text-white transition-colors cursor-pointer"
                        title="View SHAP Details"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => onOpenAction(c)}
                        className="px-2.5 py-1.5 rounded-lg bg-[#0052cc] hover:bg-[#3b82f6] text-[11px] font-extrabold text-white transition-colors cursor-pointer"
                      >
                        Action
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-3 border-t border-[#262626] flex items-center justify-between text-[11px] text-[#8e8d8a]">
            <span>Click any account dot on the scatter plot to inspect SHAP drivers.</span>
          </div>
        </div>
      </div>
    </div>
  );
};
