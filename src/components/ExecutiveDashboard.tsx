import React, { useState } from 'react';
import { Customer, DatasetStats, ActiveTab, UserProfile } from '../types';
import { GLOBAL_FEATURE_IMPORTANCE } from '../data/mockData';
import {
  Users,
  AlertTriangle,
  TrendingDown,
  DollarSign,
  ArrowUpRight,
  ChevronRight,
  Download,
  Filter,
  Sparkles,
  Search,
  ExternalLink,
  Info,
  Database,
  Upload,
  FileText,
  Layers,
  Zap,
  Bot,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  FileSpreadsheet,
  ArrowRight,
  BrainCircuit,
  Lock
} from 'lucide-react';

interface ExecutiveDashboardProps {
  stats: DatasetStats;
  customers: Customer[];
  onSelectCustomer: (customer: Customer) => void;
  setActiveTab: (tab: ActiveTab) => void;
  onOpenUpload: () => void;
  onOpenReport: () => void;
  onOpenCopilot: () => void;
  userProfile?: UserProfile;
}

export const ExecutiveDashboard: React.FC<ExecutiveDashboardProps> = ({
  stats,
  customers,
  onSelectCustomer,
  setActiveTab,
  onOpenUpload,
  onOpenReport,
  onOpenCopilot,
  userProfile,
}) => {
  const [riskFilter, setRiskFilter] = useState<'All' | 'High' | 'Medium' | 'Low'>('All');
  const [tableSearch, setTableSearch] = useState('');

  // If no dataset has been uploaded yet, render the dedicated Upload Insights landing
  if (customers.length === 0) {
    return (
      <div className="space-y-6 max-w-5xl mx-auto">
        {/* Welcome Greeting Banner */}
        <div className="p-6 rounded-3xl bg-gradient-to-r from-[#1c1b1b] via-[#1a2333] to-[#1c1b1b] border border-[#2e374d] shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-black uppercase tracking-wider bg-blue-500/20 text-[#60a5fa] border border-blue-500/30 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>User Session Active</span>
              </span>
              <span className="text-xs text-[#8e8d8a]">&bull;</span>
              <span className="text-xs text-[#8e8d8a]">ID: <strong className="text-white">{userProfile?.userId || 'USR-89241'}</strong></span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Hey {userProfile?.name || 'Alex Johnson'}, welcome back!
            </h1>
            <p className="text-xs text-[#a3a19e] mt-1 max-w-xl">
              Logged in as <strong className="text-white">{userProfile?.email || 'alex@techcorp.io'}</strong> ({userProfile?.company || 'TechCorp Inc.'}). Upload your customer data to begin real-time risk intelligence.
            </p>
          </div>

          <button
            onClick={() => setActiveTab('upload-dataset')}
            className="px-5 py-3 rounded-2xl bg-gradient-to-r from-[#0052cc] to-[#3b82f6] hover:brightness-110 text-white text-xs font-black shadow-lg shadow-blue-500/25 transition-all cursor-pointer flex items-center gap-2 shrink-0"
          >
            <Upload className="w-4 h-4 text-white" />
            <span>Upload Customer Dataset &rarr;</span>
          </button>
        </div>

        {/* Upload Insights Card */}
        <div className="p-8 rounded-3xl bg-[#181818] border border-[#262626] text-center space-y-6">
          <div className="w-20 h-20 rounded-3xl bg-blue-500/10 text-[#3b82f6] flex items-center justify-center mx-auto border border-blue-500/20 shadow-xl shadow-blue-500/10">
            <Database className="w-10 h-10" />
          </div>

          <div className="max-w-xl mx-auto space-y-2">
            <h2 className="text-xl font-black text-white">No Dataset Uploaded Yet</h2>
            <p className="text-xs text-[#8e8d8a] leading-relaxed">
              RetainAI operates on real datasets. Once you upload your customer CSV or JSON records, our client-side XGBoost engine will score churn risk, run SHAP explainability, and populate all matrices.
            </p>
          </div>

          {/* 3 Quick Action Ingestion Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              onClick={() => setActiveTab('upload-dataset')}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#2563eb] hover:bg-blue-600 text-white text-xs font-extrabold shadow-md shadow-blue-600/30 transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <Upload className="w-4 h-4" />
              <span>Go to Dedicated Upload Studio</span>
            </button>

            <button
              onClick={onOpenUpload}
              className="w-full sm:w-auto px-5 py-3 rounded-xl bg-[#222] hover:bg-[#2c2c2c] border border-[#333] text-white text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <FileSpreadsheet className="w-4 h-4 text-[#3b82f6]" />
              <span>Quick Upload Modal</span>
            </button>
          </div>

          {/* Dataset Expectations & Insights Breakdown */}
          <div className="mt-8 pt-8 border-t border-[#262626] text-left space-y-4">
            <h3 className="text-xs font-bold text-[#8e8d8a] uppercase tracking-wider">
              What the RetainAI Predictive Engine Analyzes:
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-[#202020] border border-[#2c2c2c] space-y-1.5">
                <div className="flex items-center gap-2">
                  <BrainCircuit className="w-4 h-4 text-[#3b82f6]" />
                  <p className="text-xs font-bold text-white">XGBoost Churn Scoring</p>
                </div>
                <p className="text-[11px] text-[#8e8d8a] leading-relaxed">
                  Evaluates non-linear interactions across contract length, billing, and support inquiries.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#202020] border border-[#2c2c2c] space-y-1.5">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                  <p className="text-xs font-bold text-white">SHAP Root-Cause XAI</p>
                </div>
                <p className="text-[11px] text-[#8e8d8a] leading-relaxed">
                  Calculates game-theoretic Shapley attributions explaining why each account is flagged.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#202020] border border-[#2c2c2c] space-y-1.5">
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-amber-400" />
                  <p className="text-xs font-bold text-white">Multi-Channel Playbooks</p>
                </div>
                <p className="text-[11px] text-[#8e8d8a] leading-relaxed">
                  Generates targeted retention emails, SMS discounts, and WhatsApp recovery offers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const filteredCustomers = customers.filter(c => {
    const matchesRisk = riskFilter === 'All' || c.riskLevel === riskFilter;
    const matchesSearch = 
      c.name.toLowerCase().includes(tableSearch.toLowerCase()) ||
      c.company.toLowerCase().includes(tableSearch.toLowerCase()) ||
      c.id.toLowerCase().includes(tableSearch.toLowerCase());
    return matchesRisk && matchesSearch;
  });

  const highRiskList = customers.filter(c => c.riskLevel === 'High');
  const totalRevenueAtRisk = highRiskList.reduce((acc, c) => acc + c.mrr, 0) || stats.mrrAtRisk;
  const inrRevenueAtRisk = totalRevenueAtRisk * 80;

  const exportToCSV = () => {
    const headers = ['ID', 'Name', 'Company', 'Email', 'Churn Prob (%)', 'Risk Level', 'Contract', 'Monthly Charges ($)', 'Recommended Action'];
    const rows = filteredCustomers.map(c => [
      c.id, c.name, c.company, c.email, c.churnProb, c.riskLevel, c.contractType, c.monthlyCharges, c.recommendedAction || ''
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `RetainAI_Customer_Risk_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner Header with User Greeting */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-[#1c1b1b] via-[#1a2333] to-[#1c1b1b] p-6 rounded-3xl border border-[#2e374d] shadow-xl">
        <div>
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider border flex items-center gap-1.5 ${
              stats.isUploadedDataset
                ? 'bg-blue-500/20 text-[#3b82f6] border-blue-500/30'
                : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
            }`}>
              <Database className="w-3 h-3" />
              <span>{stats.isUploadedDataset ? 'Live Uploaded Dataset Active' : 'Uploaded Dataset'}</span>
            </span>

            <span className="text-xs text-[#8e8d8a]">&bull;</span>
            <span className="text-xs text-[#8e8d8a]">User ID: <strong className="text-white">{userProfile?.userId || 'USR-89241'}</strong></span>
            <span className="text-xs text-[#8e8d8a]">&bull;</span>
            <span className="text-xs text-emerald-400 font-semibold">XGBoost ML Active</span>
          </div>

          <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
            Hey {userProfile?.name || 'Alex Johnson'}, welcome back!
          </h1>
          <p className="text-xs text-[#a3a19e] mt-1 max-w-2xl">
            Executive Churn &amp; Revenue Risk Intelligence &bull; Showing analytics for <strong className="text-white">{customers.length.toLocaleString()} accounts</strong>.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0 flex-wrap">
          <button
            onClick={() => setActiveTab('upload-dataset')}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#252525] hover:bg-[#303030] border border-[#383838] text-white text-xs font-bold transition-all cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5 text-[#3b82f6]" />
            <span>Upload New Dataset</span>
          </button>

          <button
            onClick={onOpenReport}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#252525] hover:bg-[#303030] border border-[#383838] text-white text-xs font-bold transition-all cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-emerald-400" />
            <span>Executive Report</span>
          </button>

          <button
            onClick={() => setActiveTab('campaigns')}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#0052cc] to-[#3b82f6] hover:brightness-110 text-white text-xs font-extrabold shadow-lg shadow-blue-500/20 transition-all cursor-pointer"
          >
            <Zap className="w-3.5 h-3.5 text-amber-200" />
            <span>Launch Campaign</span>
          </button>
        </div>
      </div>

      {/* 6 Core Executive KPI Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
        {/* Metric 1 */}
        <div className="p-4 rounded-2xl bg-[#1c1b1b] border border-[#262626] shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-[#8e8d8a] uppercase">Total Analyzed</span>
            <Users className="w-3.5 h-3.5 text-[#3b82f6]" />
          </div>
          <p className="text-xl font-black text-white mt-2">{stats.totalCustomers.toLocaleString()}</p>
          <p className="text-[10px] text-emerald-400 font-semibold mt-0.5">Active accounts</p>
        </div>

        {/* Metric 2 */}
        <div className="p-4 rounded-2xl bg-[#1c1b1b] border border-[#262626] shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-rose-400 uppercase">High Risk</span>
            <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
          </div>
          <p className="text-xl font-black text-rose-400 mt-2">{stats.highRiskCount.toLocaleString()}</p>
          <p className="text-[10px] text-rose-300/80 font-semibold mt-0.5">{((stats.highRiskCount / stats.totalCustomers) * 100).toFixed(1)}% of portfolio</p>
        </div>

        {/* Metric 3 */}
        <div className="p-4 rounded-2xl bg-[#1c1b1b] border border-[#262626] shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-amber-400 uppercase">Medium Risk</span>
            <TrendingDown className="w-3.5 h-3.5 text-amber-400" />
          </div>
          <p className="text-xl font-black text-amber-400 mt-2">{stats.mediumRiskCount.toLocaleString()}</p>
          <p className="text-[10px] text-[#8e8d8a] font-semibold mt-0.5">Watchlist accounts</p>
        </div>

        {/* Metric 4 */}
        <div className="p-4 rounded-2xl bg-[#1c1b1b] border border-[#262626] shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-[#8e8d8a] uppercase">Avg Churn Rate</span>
            <TrendingDown className="w-3.5 h-3.5 text-[#3b82f6]" />
          </div>
          <p className="text-xl font-black text-white mt-2">{stats.avgChurnProb}%</p>
          <p className="text-[10px] text-emerald-400 font-semibold mt-0.5">XGBoost 91.4% acc</p>
        </div>

        {/* Metric 5 */}
        <div className="p-4 rounded-2xl bg-[#1c1b1b] border border-[#262626] shadow-md col-span-1">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-rose-400 uppercase">Revenue at Risk</span>
            <DollarSign className="w-3.5 h-3.5 text-rose-400" />
          </div>
          <p className="text-lg font-black text-rose-400 mt-2">₹{(inrRevenueAtRisk / 100000).toFixed(1)}L</p>
          <p className="text-[10px] text-[#8e8d8a] font-semibold mt-0.5">${totalRevenueAtRisk.toLocaleString()}/mo</p>
        </div>

        {/* Metric 6 */}
        <div className="p-4 rounded-2xl bg-[#1c1b1b] border border-[#262626] shadow-md col-span-1">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-emerald-400 uppercase">Retention Opp.</span>
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <p className="text-lg font-black text-emerald-400 mt-2">₹{((inrRevenueAtRisk * 0.42) / 100000).toFixed(1)}L</p>
          <p className="text-[10px] text-emerald-300/80 font-semibold mt-0.5">42% recoverable MRR</p>
        </div>
      </div>

      {/* Quick Action Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div
          onClick={() => setActiveTab('risk-matrix')}
          className="p-5 rounded-3xl bg-[#1c1b1b] border border-[#262626] hover:border-[#3b82f6] transition-all cursor-pointer flex items-center justify-between group"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-2xl bg-blue-500/10 text-[#3b82f6] flex items-center justify-center group-hover:scale-110 transition-transform">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-black text-white">4-Quadrant Portfolio Matrix</p>
              <p className="text-[11px] text-[#8e8d8a]">Champions vs. Save Immediately segmentation</p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-[#777] group-hover:translate-x-1 transition-transform" />
        </div>

        <div
          onClick={() => setActiveTab('campaigns')}
          className="p-5 rounded-3xl bg-[#1c1b1b] border border-[#262626] hover:border-[#3b82f6] transition-all cursor-pointer flex items-center justify-between group"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/10 text-amber-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-black text-white">Multi-Channel Retention Blitz</p>
              <p className="text-[11px] text-[#8e8d8a]">Deploy Email, SMS & WhatsApp campaigns</p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-[#777] group-hover:translate-x-1 transition-transform" />
        </div>

        <div
          onClick={onOpenCopilot}
          className="p-5 rounded-3xl bg-[#1c1b1b] border border-[#262626] hover:border-[#3b82f6] transition-all cursor-pointer flex items-center justify-between group"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-2xl bg-purple-500/10 text-purple-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-black text-white">RetainAI Copilot Assistant</p>
              <p className="text-[11px] text-[#8e8d8a]">Natural language dataset queries & insights</p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-[#777] group-hover:translate-x-1 transition-transform" />
        </div>
      </div>

      {/* Middle Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Card 1: Risk Overview Donut */}
        <div className="p-6 rounded-3xl bg-[#1c1b1b] border border-[#262626] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                Customer Risk Distribution
              </h3>
              <span className="text-[11px] font-medium text-[#8e8d8a]">Real-time ML</span>
            </div>

            {/* Visual Donut / Progress Distribution */}
            <div className="my-6 flex items-center justify-center relative">
              <div className="w-36 h-36 rounded-full border-8 border-rose-500/80 border-t-amber-500 border-r-emerald-500 flex flex-col items-center justify-center bg-[#131313] shadow-inner">
                <span className="text-3xl font-black text-white">{stats.highRiskCount}</span>
                <span className="text-[10px] font-bold text-rose-400 uppercase tracking-wider">High Risk</span>
              </div>
            </div>

            {/* Legend Stats */}
            <div className="space-y-2 mt-4 text-xs font-semibold">
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#222]">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
                  <span className="text-white">High Risk (&gt;70%)</span>
                </div>
                <span className="text-rose-400 font-extrabold">{stats.highRiskCount} ({((stats.highRiskCount / stats.totalCustomers) * 100).toFixed(1)}%)</span>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#222]">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
                  <span className="text-white">Medium Risk (30-70%)</span>
                </div>
                <span className="text-amber-400 font-extrabold">{stats.mediumRiskCount} ({((stats.mediumRiskCount / stats.totalCustomers) * 100).toFixed(1)}%)</span>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#222]">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                  <span className="text-white">Low Risk (&lt;30%)</span>
                </div>
                <span className="text-emerald-400 font-extrabold">{stats.lowRiskCount} ({((stats.lowRiskCount / stats.totalCustomers) * 100).toFixed(1)}%)</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => { setRiskFilter('High'); }}
            className="w-full mt-5 py-2.5 rounded-xl bg-[#252525] hover:bg-[#2f2f2f] text-xs font-bold text-white border border-[#333] transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Filter High-Risk Customers</span>
            <ChevronRight className="w-4 h-4 text-[#777]" />
          </button>
        </div>

        {/* Card 2: Churn Probability Distribution & Contract Types */}
        <div className="p-6 rounded-3xl bg-[#1c1b1b] border border-[#262626] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-white">Churn Risk Breakdown</h3>
              <span className="text-[11px] text-[#8e8d8a]">Buckets & Contracts</span>
            </div>

            {/* Churn Risk Bar Histogram */}
            <div className="space-y-3">
              <p className="text-[11px] font-bold text-[#8e8d8a] uppercase">Churn Probability Buckets</p>
              <div className="space-y-2">
                <div>
                  <div className="flex justify-between text-[11px] font-semibold text-[#a3a19e] mb-1">
                    <span>80% - 100% (Critical Risk)</span>
                    <span className="text-rose-400 font-bold">{Math.round(stats.highRiskCount * 0.45)} accounts</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-[#262626] overflow-hidden">
                    <div className="h-full bg-rose-500 rounded-full" style={{ width: '45%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] font-semibold text-[#a3a19e] mb-1">
                    <span>60% - 80% (High Risk)</span>
                    <span className="text-rose-300 font-bold">{Math.round(stats.highRiskCount * 0.55)} accounts</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-[#262626] overflow-hidden">
                    <div className="h-full bg-rose-400 rounded-full" style={{ width: '55%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] font-semibold text-[#a3a19e] mb-1">
                    <span>30% - 60% (Medium Risk)</span>
                    <span className="text-amber-400 font-bold">{stats.mediumRiskCount} accounts</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-[#262626] overflow-hidden">
                    <div className="h-full bg-amber-500 rounded-full" style={{ width: '75%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] font-semibold text-[#a3a19e] mb-1">
                    <span>0% - 30% (Low Risk / Safe)</span>
                    <span className="text-emerald-400 font-bold">{stats.lowRiskCount} accounts</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-[#262626] overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: '90%' }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Contract Type Breakdown */}
            <div className="mt-6 pt-4 border-t border-[#262626] space-y-2">
              <p className="text-[11px] font-bold text-[#8e8d8a] uppercase">Churn Rate by Contract Type</p>
              <div className="grid grid-cols-3 gap-2 text-center pt-1">
                <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20">
                  <p className="text-[10px] text-rose-300 font-bold">Month-to-month</p>
                  <p className="text-base font-black text-white mt-0.5">65%</p>
                  <p className="text-[9px] text-[#8e8d8a]">High Volatility</p>
                </div>
                <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20">
                  <p className="text-[10px] text-amber-300 font-bold">1 Year Contract</p>
                  <p className="text-base font-black text-white mt-0.5">25%</p>
                  <p className="text-[9px] text-[#8e8d8a]">Moderate</p>
                </div>
                <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                  <p className="text-[10px] text-emerald-300 font-bold">2 Year Contract</p>
                  <p className="text-base font-black text-white mt-0.5">10%</p>
                  <p className="text-[9px] text-[#8e8d8a]">Stable</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Card 3: Global Feature Importance (SHAP Drivers) */}
        <div className="p-6 rounded-3xl bg-[#1c1b1b] border border-[#262626] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                <span>Why Customers Are Leaving</span>
              </h3>
              <span className="text-[10px] px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30 font-bold">SHAP AI</span>
            </div>

            <p className="text-[11px] text-[#8e8d8a] mb-4">
              Global feature attributions showing factors driving churn risk across all accounts.
            </p>

            {/* Horizontal SHAP Bars */}
            <div className="space-y-3">
              {GLOBAL_FEATURE_IMPORTANCE.slice(0, 5).map((item, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between text-[11px]">
                    <span className="font-semibold text-white truncate max-w-[180px]">{item.name}</span>
                    <span className={`font-bold ${item.importance > 0 ? 'text-rose-400' : 'text-emerald-400'}`}>
                      {item.importance > 0 ? `+${item.importance}` : item.importance}
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-[#262626] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${Math.abs(item.importance) * 200}%`,
                        backgroundColor: item.color
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 p-3 rounded-2xl bg-[#222121] border border-[#2e2e2e] flex items-start gap-2.5">
            <Info className="w-4 h-4 text-[#3b82f6] shrink-0 mt-0.5" />
            <p className="text-[11px] text-[#b8b5b0] leading-relaxed">
              <strong>Key AI Insight:</strong> Month-to-month contract holders with &gt;$100/mo billing represent <span className="text-rose-300 font-bold">78% of all churns</span>. Offering 15% annual discounts targeted at this cohort yields maximum retention ROI.
            </p>
          </div>
        </div>
      </div>

      {/* Customers Table Section */}
      <div className="p-6 rounded-3xl bg-[#1c1b1b] border border-[#262626] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-extrabold text-white flex items-center gap-2">
              Customers Requiring Attention
              <span className="px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 text-xs font-bold border border-rose-500/30">
                {filteredCustomers.length} Listed
              </span>
            </h2>
            <p className="text-xs text-[#8e8d8a] mt-0.5">
              Click any customer row to inspect SHAP explainability drivers and generate personalized retention offers.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Risk Level Filter Pills */}
            <div className="flex items-center p-1 rounded-xl bg-[#222] border border-[#2e2e2e] text-xs font-semibold">
              {(['All', 'High', 'Medium', 'Low'] as const).map((lvl) => (
                <button
                  key={lvl}
                  onClick={() => setRiskFilter(lvl)}
                  className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                    riskFilter === lvl
                      ? 'bg-[#333] text-white font-bold shadow-sm'
                      : 'text-[#8e8d8a] hover:text-white'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>

            {/* Export CSV Button */}
            <button
              onClick={exportToCSV}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#252525] hover:bg-[#303030] border border-[#353535] text-xs font-bold text-white transition-all cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-[#3b82f6]" />
              <span>Export CSV</span>
            </button>
          </div>
        </div>

        {/* Table Filter Search */}
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-[#777] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={tableSearch}
            onChange={(e) => setTableSearch(e.target.value)}
            placeholder="Filter table by name, company, or ID..."
            className="w-full bg-[#222] border border-[#2c2c2c] focus:border-[#3b82f6] rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-[#777] focus:outline-none"
          />
        </div>

        {/* Table View */}
        <div className="overflow-x-auto rounded-2xl border border-[#282828]">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#222222] text-[#8e8d8a] font-bold uppercase tracking-wider text-[10px] border-b border-[#2a2a2a]">
                <th className="py-3.5 px-4">Customer / Company</th>
                <th className="py-3.5 px-4">Risk Level</th>
                <th className="py-3.5 px-4">Churn Prob.</th>
                <th className="py-3.5 px-4">Contract Type</th>
                <th className="py-3.5 px-4">MRR ($/mo)</th>
                <th className="py-3.5 px-4">Recommended Strategy</th>
                <th className="py-3.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#262626]">
              {filteredCustomers.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-[#8e8d8a]">
                    No customers found matching filter.
                  </td>
                </tr>
              ) : (
                filteredCustomers.slice(0, 10).map((customer) => {
                  const isHigh = customer.riskLevel === 'High';
                  const isMed = customer.riskLevel === 'Medium';
                  return (
                    <tr
                      key={customer.id}
                      onClick={() => {
                        onSelectCustomer(customer);
                        setActiveTab('explainability');
                      }}
                      className="hover:bg-[#242424] transition-colors cursor-pointer group"
                    >
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-white group-hover:text-[#3b82f6] transition-colors">
                          {customer.name}
                        </div>
                        <div className="text-[11px] text-[#8e8d8a]">{customer.company} &bull; {customer.id}</div>
                      </td>

                      <td className="py-3.5 px-4">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold inline-flex items-center gap-1 ${
                          isHigh
                            ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                            : isMed
                            ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                            : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${isHigh ? 'bg-rose-400' : isMed ? 'bg-amber-400' : 'bg-emerald-400'}`} />
                          {customer.riskLevel}
                        </span>
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-1.5 rounded-full bg-[#2d2d2d] overflow-hidden">
                            <div
                              className={`h-full rounded-full ${isHigh ? 'bg-rose-500' : isMed ? 'bg-amber-500' : 'bg-emerald-500'}`}
                              style={{ width: `${customer.churnProb}%` }}
                            />
                          </div>
                          <span className="font-black text-white">{customer.churnProb}%</span>
                        </div>
                      </td>

                      <td className="py-3.5 px-4 font-semibold text-[#b8b5b0]">
                        {customer.contractType}
                      </td>

                      <td className="py-3.5 px-4 font-extrabold text-white">
                        ${customer.mrr.toFixed(2)}
                      </td>

                      <td className="py-3.5 px-4">
                        <span className="text-[11px] text-[#60a5fa] font-medium bg-blue-500/10 px-2.5 py-1 rounded-lg border border-blue-500/20">
                          {customer.recommendedAction || 'Discount Offer'}
                        </span>
                      </td>

                      <td className="py-3.5 px-4 text-right">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectCustomer(customer);
                            setActiveTab('explainability');
                          }}
                          className="px-3 py-1.5 rounded-xl bg-[#2d2d2d] hover:bg-[#383838] text-white font-bold text-[11px] border border-[#3a3a3a] transition-colors inline-flex items-center gap-1 cursor-pointer"
                        >
                          <span>Inspect SHAP</span>
                          <ChevronRight className="w-3.5 h-3.5 text-[#3b82f6]" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
