import React, { useState } from 'react';
import { Customer, ActiveTab } from '../types';
import {
  Users,
  Search,
  ChevronRight,
  Download,
  AlertTriangle,
  ArrowUpDown,
  Filter,
  CheckCircle2,
  Eye,
  Zap,
  TrendingUp,
  TrendingDown,
  X,
  Sparkles,
  Send
} from 'lucide-react';

interface CustomersListProps {
  customers: Customer[];
  onSelectCustomer: (c: Customer) => void;
  setActiveTab: (tab: ActiveTab) => void;
}

export const CustomersList: React.FC<CustomersListProps> = ({
  customers,
  onSelectCustomer,
  setActiveTab,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [riskFilter, setRiskFilter] = useState<'All' | 'High' | 'Medium' | 'Low'>('All');
  const [contractFilter, setContractFilter] = useState<'All' | 'Month-to-month' | 'One year' | 'Two year'>('All');
  const [sortBy, setSortBy] = useState<'risk' | 'mrr' | 'tenure'>('risk');
  const [inspectCustomer, setInspectCustomer] = useState<Customer | null>(null);

  const filtered = customers
    .filter(c => {
      const matchSearch =
        c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchRisk = riskFilter === 'All' || c.riskLevel === riskFilter;
      const matchContract = contractFilter === 'All' || c.contractType === contractFilter;
      return matchSearch && matchRisk && matchContract;
    })
    .sort((a, b) => {
      if (sortBy === 'risk') return b.churnProb - a.churnProb;
      if (sortBy === 'mrr') return b.mrr - a.mrr;
      if (sortBy === 'tenure') return b.tenureMonths - a.tenureMonths;
      return 0;
    });

  if (customers.length === 0) {
    return (
      <div className="p-12 rounded-3xl bg-[#181818] border border-[#262626] text-center space-y-4 max-w-2xl mx-auto my-8">
        <div className="w-16 h-16 rounded-2xl bg-blue-500/10 text-[#3b82f6] flex items-center justify-center mx-auto">
          <Users className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-black text-white">No Customers Loaded</h2>
        <p className="text-xs text-[#8e8d8a] max-w-md mx-auto">
          Please upload your customer dataset to populate the directory with calculated churn probabilities and SHAP factor attribution.
        </p>
        <button
          onClick={() => setActiveTab('upload-dataset')}
          className="px-6 py-3 rounded-xl bg-[#2563eb] hover:bg-blue-600 text-white text-xs font-bold shadow-md transition-all cursor-pointer inline-flex items-center gap-2"
        >
          <span>Go to Dataset Upload Studio</span>
        </button>
      </div>
    );
  }

  const exportCSV = () => {
    const headers = ['ID', 'Name', 'Company', 'Email', 'Churn Prob (%)', 'Risk Level', 'Contract', 'MRR ($)', 'Recommended Action'];
    const rows = filtered.map(c => [c.id, c.name, c.company, c.email, c.churnProb, c.riskLevel, c.contractType, c.mrr, c.recommendedAction || '']);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `RetainAI_Customers_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-[#1c1b1b] border border-[#262626]">
        <div>
          <h1 className="text-xl font-black text-white flex items-center gap-2">
            <Users className="w-5 h-5 text-[#3b82f6]" />
            <span>Customer Intelligence Directory</span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#252525] text-[#a3a19e] font-bold border border-[#333]">
              {filtered.length} Accounts
            </span>
          </h1>
          <p className="text-xs text-[#8e8d8a] mt-1">
            Browse all customer accounts, inspect individualized SHAP driver waterfalls, and dispatch retention interventions.
          </p>
        </div>

        <button
          onClick={exportCSV}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#252525] hover:bg-[#303030] text-xs font-bold text-white border border-[#353535] transition-colors cursor-pointer self-start sm:self-auto"
        >
          <Download className="w-4 h-4 text-[#3b82f6]" />
          <span>Export CSV</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="p-4 rounded-3xl bg-[#1c1b1b] border border-[#262626] flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#777] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by customer name, company, email, or #ID..."
            className="w-full bg-[#141414] border border-[#2e2e2e] focus:border-[#3b82f6] rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-[#777] focus:outline-none"
          />
        </div>

        {/* Filter Dropdowns */}
        <div className="flex flex-wrap items-center gap-2.5 text-xs">
          {/* Risk Filter */}
          <select
            value={riskFilter}
            onChange={(e) => setRiskFilter(e.target.value as any)}
            className="bg-[#141414] border border-[#2e2e2e] focus:border-[#3b82f6] rounded-xl px-3 py-2 font-bold text-white focus:outline-none"
          >
            <option value="All">All Risk Levels</option>
            <option value="High">High Risk Only</option>
            <option value="Medium">Medium Risk Only</option>
            <option value="Low">Low Risk Only</option>
          </select>

          {/* Contract Filter */}
          <select
            value={contractFilter}
            onChange={(e) => setContractFilter(e.target.value as any)}
            className="bg-[#141414] border border-[#2e2e2e] focus:border-[#3b82f6] rounded-xl px-3 py-2 font-bold text-white focus:outline-none"
          >
            <option value="All">All Contract Types</option>
            <option value="Month-to-month">Month-to-month</option>
            <option value="One year">One year</option>
            <option value="Two year">Two year</option>
          </select>

          {/* Sort By */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="bg-[#141414] border border-[#2e2e2e] focus:border-[#3b82f6] rounded-xl px-3 py-2 font-bold text-white focus:outline-none"
          >
            <option value="risk">Sort by Highest Churn Risk</option>
            <option value="mrr">Sort by Highest MRR</option>
            <option value="tenure">Sort by Longest Tenure</option>
          </select>
        </div>
      </div>

      {/* Customer Directory Table */}
      <div className="overflow-x-auto rounded-3xl border border-[#262626] bg-[#1c1b1b]">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-[#222222] text-[#8e8d8a] font-bold uppercase tracking-wider text-[10px] border-b border-[#2a2a2a]">
              <th className="py-3.5 px-4">Customer / Account</th>
              <th className="py-3.5 px-4">Risk Level</th>
              <th className="py-3.5 px-4">Churn Prob.</th>
              <th className="py-3.5 px-4">Main Reason (SHAP)</th>
              <th className="py-3.5 px-4">Contract / MRR</th>
              <th className="py-3.5 px-4">Recommended Action</th>
              <th className="py-3.5 px-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#262626]">
            {filtered.map((c) => {
              const isHigh = c.riskLevel === 'High';
              const isMed = c.riskLevel === 'Medium';
              const topShap = c.shapFactors?.[0];
              return (
                <tr
                  key={c.id}
                  onClick={() => setInspectCustomer(c)}
                  className="hover:bg-[#242424] transition-colors cursor-pointer group"
                >
                  <td className="py-3.5 px-4">
                    <div className="font-bold text-white group-hover:text-[#3b82f6] transition-colors">
                      {c.name}
                    </div>
                    <div className="text-[11px] text-[#8e8d8a]">{c.company} &bull; {c.id}</div>
                  </td>

                  <td className="py-3.5 px-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold inline-flex items-center gap-1 ${
                      isHigh ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' : isMed ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    }`}>
                      {c.riskLevel} Risk
                    </span>
                  </td>

                  <td className="py-3.5 px-4 font-black text-white">
                    <div className="flex items-center gap-2">
                      <div className="w-12 h-1.5 rounded-full bg-[#2d2d2d] overflow-hidden">
                        <div
                          className={`h-full rounded-full ${isHigh ? 'bg-rose-500' : isMed ? 'bg-amber-500' : 'bg-emerald-500'}`}
                          style={{ width: `${c.churnProb}%` }}
                        />
                      </div>
                      <span>{c.churnProb}%</span>
                    </div>
                  </td>

                  <td className="py-3.5 px-4 text-[#aaa] max-w-[180px] truncate">
                    {topShap?.name || 'Month-to-Month Contract'}
                  </td>

                  <td className="py-3.5 px-4 font-semibold text-white">
                    <div>${c.mrr.toFixed(2)}/mo</div>
                    <div className="text-[10px] text-[#888]">{c.contractType}</div>
                  </td>

                  <td className="py-3.5 px-4">
                    <span className="text-[11px] text-[#60a5fa] font-medium bg-blue-500/10 px-2.5 py-1 rounded-lg border border-blue-500/20">
                      {c.recommendedAction || 'Discount Offer'}
                    </span>
                  </td>

                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectCustomer(c);
                          setActiveTab('explainability');
                        }}
                        className="px-2.5 py-1.5 rounded-xl bg-[#282828] hover:bg-[#333] text-white font-bold text-[11px] border border-[#383838] transition-colors inline-flex items-center gap-1 cursor-pointer"
                        title="SHAP Waterfall"
                      >
                        <Eye className="w-3.5 h-3.5 text-[#3b82f6]" />
                        <span>SHAP</span>
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectCustomer(c);
                          setActiveTab('campaigns');
                        }}
                        className="px-2.5 py-1.5 rounded-xl bg-[#0052cc] hover:bg-[#3b82f6] text-white font-bold text-[11px] transition-colors inline-flex items-center gap-1 cursor-pointer"
                        title="Outreach"
                      >
                        <Send className="w-3 h-3" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Slide-out Quick Customer Detail Modal */}
      {inspectCustomer && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-xl bg-[#1c1b1b] border border-[#2e2e2e] rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-5 border-b border-[#262626] flex items-center justify-between bg-[#222]">
              <div>
                <h3 className="text-base font-black text-white">{inspectCustomer.name}</h3>
                <p className="text-xs text-[#8e8d8a]">{inspectCustomer.company} &bull; {inspectCustomer.email}</p>
              </div>
              <button
                onClick={() => setInspectCustomer(null)}
                className="p-1.5 rounded-xl text-[#8e8d8a] hover:text-white hover:bg-[#2a2a2a] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-5">
              {/* Risk Badge */}
              <div className="p-4 rounded-2xl bg-[#161616] border border-[#262626] flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-[#8e8d8a] font-bold uppercase">ML Churn Risk</p>
                  <p className="text-2xl font-black text-rose-400 mt-0.5">{inspectCustomer.churnProb}% ({inspectCustomer.riskLevel} Risk)</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-[#8e8d8a] font-bold uppercase">MRR / Contract</p>
                  <p className="text-sm font-extrabold text-white mt-0.5">${inspectCustomer.mrr}/mo &bull; {inspectCustomer.contractType}</p>
                </div>
              </div>

              {/* Spicy AI Notes */}
              {inspectCustomer.aiNotes && (
                <div className="p-4 rounded-2xl bg-blue-500/10 border border-blue-500/20 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#3b82f6]">
                    <Sparkles className="w-4 h-4" />
                    <span>AI Retention Insight</span>
                  </div>
                  <p className="text-xs text-[#ddd] leading-relaxed">{inspectCustomer.aiNotes}</p>
                </div>
              )}

              {/* SHAP Waterfall Preview */}
              <div className="space-y-2">
                <p className="text-xs font-bold text-[#8e8d8a] uppercase">Top SHAP Feature Factors</p>
                <div className="space-y-2">
                  {inspectCustomer.shapFactors?.map((f) => (
                    <div key={f.id} className="p-3 rounded-xl bg-[#181818] border border-[#262626] flex items-center justify-between text-xs">
                      <div>
                        <p className="font-bold text-white">{f.name}</p>
                        <p className="text-[10px] text-[#888]">{f.detail}</p>
                      </div>
                      <span className={`font-black ${f.impact > 0 ? 'text-rose-400' : 'text-emerald-400'}`}>
                        {f.impact > 0 ? `+${f.impact.toFixed(2)}` : f.impact.toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-[#262626] bg-[#222] flex items-center justify-between">
              <button
                onClick={() => {
                  onSelectCustomer(inspectCustomer);
                  setInspectCustomer(null);
                  setActiveTab('explainability');
                }}
                className="px-4 py-2 rounded-xl bg-[#2a2a2a] hover:bg-[#333] text-white text-xs font-bold transition-colors cursor-pointer"
              >
                Deep SHAP Analysis
              </button>

              <button
                onClick={() => {
                  onSelectCustomer(inspectCustomer);
                  setInspectCustomer(null);
                  setActiveTab('campaigns');
                }}
                className="px-5 py-2 rounded-xl bg-[#0052cc] hover:bg-[#3b82f6] text-white text-xs font-extrabold shadow-md transition-colors cursor-pointer"
              >
                Deploy Retention Offer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
