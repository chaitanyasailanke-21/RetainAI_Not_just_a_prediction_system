import React from 'react';
import { Customer, DatasetStats } from '../types';
import {
  FileText,
  Download,
  Printer,
  X,
  ShieldCheck,
  AlertTriangle,
  Award,
  TrendingDown,
  Building,
  CheckCircle2
} from 'lucide-react';

interface ExecutiveReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  customers: Customer[];
  stats: DatasetStats;
}

export const ExecutiveReportModal: React.FC<ExecutiveReportModalProps> = ({
  isOpen,
  onClose,
  customers,
  stats,
}) => {
  if (!isOpen) return null;

  const highRiskCustomers = customers.filter(c => c.riskLevel === 'High');
  const totalRevenueAtRisk = highRiskCustomers.reduce((acc, c) => acc + c.mrr, 0);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-3xl bg-[#1c1b1b] border border-[#2e2e2e] rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header Bar */}
        <div className="p-5 border-b border-[#262626] flex items-center justify-between bg-[#222121]">
          <div className="flex items-center gap-2.5">
            <FileText className="w-5 h-5 text-[#3b82f6]" />
            <div>
              <h3 className="text-base font-black text-white">Executive Churn Intelligence Report</h3>
              <p className="text-[11px] text-[#8e8d8a]">Generated for Executive Committee & Customer Success Leads</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#262626] hover:bg-[#303030] text-xs font-bold text-white border border-[#383838] transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / PDF</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-xl text-[#8e8d8a] hover:text-white hover:bg-[#2a2a2a] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Report Document */}
        <div className="p-8 overflow-y-auto space-y-6 text-white font-sans bg-[#151515]">
          {/* Document Header */}
          <div className="pb-6 border-b border-[#2a2a2a] flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-black tracking-widest text-[#3b82f6] uppercase">
                <span>RETAINAI</span>
                <span>&bull;</span>
                <span className="text-[#888]">PORTFOLIO AUDIT</span>
              </div>
              <h1 className="text-2xl font-black mt-1">Customer Churn & Revenue Exposure Assessment</h1>
              <p className="text-xs text-[#8e8d8a] mt-1">
                Evaluation Window: Q3 Real-Time ML Inference &bull; Model: XGBoost v3.4 (91.4% Accuracy)
              </p>
            </div>

            <div className="text-right text-xs">
              <span className={`px-2.5 py-1 rounded-full font-bold text-[10px] uppercase border ${
                stats.isUploadedDataset
                  ? 'bg-blue-500/10 text-[#3b82f6] border-blue-500/20'
                  : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
              }`}>
                {stats.isUploadedDataset ? 'Live Uploaded Dataset' : 'Demo Benchmark Data'}
              </span>
              <p className="text-[#666] text-[10px] mt-1">Date: {new Date().toLocaleDateString()}</p>
            </div>
          </div>

          {/* Executive Summary Paragraph */}
          <div className="p-5 rounded-2xl bg-[#1c1b1b] border border-[#262626] space-y-2">
            <h4 className="text-xs font-black text-[#3b82f6] uppercase tracking-wider">1. Executive Summary</h4>
            <p className="text-xs text-[#ccc] leading-relaxed">
              Based on machine learning evaluation across <strong>{stats.totalCustomers.toLocaleString()} accounts</strong>, the projected baseline churn rate is <strong>{stats.avgChurnProb}%</strong>. An estimated <strong>{stats.highRiskCount.toLocaleString()} high-risk accounts</strong> are exhibiting urgent exit patterns, representing <strong>₹{((totalRevenueAtRisk || stats.mrrAtRisk) * 80).toLocaleString()} (${(totalRevenueAtRisk || stats.mrrAtRisk).toLocaleString()}/mo)</strong> in monthly revenue exposure. Proactive deployment of multi-year contract conversion incentives is projected to protect up to 42% of exposed MRR.
            </p>
          </div>

          {/* KPI Summary Grid */}
          <div className="space-y-2">
            <h4 className="text-xs font-black text-[#8e8d8a] uppercase tracking-wider">2. Core Portfolio Metrics</h4>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-4 rounded-2xl bg-[#1c1b1b] border border-[#262626]">
                <p className="text-[10px] text-[#8e8d8a] font-bold uppercase">Total Accounts</p>
                <p className="text-xl font-black text-white mt-1">{stats.totalCustomers.toLocaleString()}</p>
                <p className="text-[10px] text-[#666] mt-0.5">Active subscriptions</p>
              </div>

              <div className="p-4 rounded-2xl bg-[#1c1b1b] border border-[#262626]">
                <p className="text-[10px] text-rose-400 font-bold uppercase">High Churn Risk</p>
                <p className="text-xl font-black text-rose-400 mt-1">{stats.highRiskCount.toLocaleString()}</p>
                <p className="text-[10px] text-rose-400/80 mt-0.5">{((stats.highRiskCount / stats.totalCustomers) * 100).toFixed(1)}% of portfolio</p>
              </div>

              <div className="p-4 rounded-2xl bg-[#1c1b1b] border border-[#262626]">
                <p className="text-[10px] text-emerald-400 font-bold uppercase">Est. Revenue at Risk</p>
                <p className="text-xl font-black text-emerald-400 mt-1">₹{((totalRevenueAtRisk || stats.mrrAtRisk) * 80).toLocaleString()}</p>
                <p className="text-[10px] text-emerald-400/80 mt-0.5">${(totalRevenueAtRisk || stats.mrrAtRisk).toLocaleString()}/mo</p>
              </div>
            </div>
          </div>

          {/* Root Cause Analysis (SHAP) */}
          <div className="p-5 rounded-2xl bg-[#1c1b1b] border border-[#262626] space-y-3">
            <h4 className="text-xs font-black text-[#3b82f6] uppercase tracking-wider">3. Primary Root-Cause Drivers (SHAP Attribution)</h4>
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#161616] border border-[#222]">
                <span className="font-bold text-white">Month-to-Month Contract Volatility</span>
                <span className="text-rose-400 font-black">+35% Churn Impact</span>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#161616] border border-[#222]">
                <span className="font-bold text-white">Elevated Monthly Charges ($110+ tier)</span>
                <span className="text-rose-400 font-black">+28% Churn Impact</span>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#161616] border border-[#222]">
                <span className="font-bold text-white">Support Ticket Escalation (≥3 in 30 days)</span>
                <span className="text-rose-400 font-black">+22% Churn Impact</span>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#161616] border border-[#222]">
                <span className="font-bold text-white">Multi-Service Attachment Ecosystem</span>
                <span className="text-emerald-400 font-black">-24% Retention Moat</span>
              </div>
            </div>
          </div>

          {/* Top Priority Action Plan */}
          <div className="p-5 rounded-2xl bg-[#1c1b1b] border border-[#262626] space-y-3">
            <h4 className="text-xs font-black text-[#3b82f6] uppercase tracking-wider">4. Recommended Action Plan</h4>
            <div className="space-y-2 text-xs text-[#ccc]">
              <p className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>Phase 1:</strong> Deploy 15% Annual Conversion Offer to all month-to-month accounts with churn risk ≥70%.</span>
              </p>
              <p className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>Phase 2:</strong> Schedule VP/CSM technical audit calls for top 10 enterprise revenue accounts in high-risk bracket.</span>
              </p>
              <p className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>Phase 3:</strong> Automate re-engagement email sequence for dormant accounts inactive for ≥14 days.</span>
              </p>
            </div>
          </div>

          {/* Signoff */}
          <div className="pt-4 border-t border-[#262626] flex items-center justify-between text-[11px] text-[#666]">
            <span>RetainAI Enterprise Analytics</span>
            <span>Confidential &bull; Generated by RetainAI by Binary Bois</span>
          </div>
        </div>
      </div>
    </div>
  );
};
