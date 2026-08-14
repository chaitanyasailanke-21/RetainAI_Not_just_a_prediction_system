import React, { useState, useEffect } from 'react';
import { Customer, ActiveTab } from '../types';
import { GLOBAL_FEATURE_IMPORTANCE, MODEL_BENCHMARKS } from '../data/mockData';
import {
  BrainCircuit,
  Sparkles,
  ChevronRight,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  RefreshCw,
  Send,
  Zap,
  CheckCircle2,
  BarChart3,
  Layers,
  Award,
  Activity,
  Cpu
} from 'lucide-react';

interface ExplainableAIProps {
  customer: Customer;
  customers: Customer[];
  onSelectCustomer: (c: Customer) => void;
  setActiveTab: (tab: ActiveTab) => void;
}

export const ExplainableAI: React.FC<ExplainableAIProps> = ({
  customer,
  customers,
  onSelectCustomer,
  setActiveTab,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'individual' | 'global' | 'models'>('individual');
  const [aiExplanation, setAiExplanation] = useState<string>(
    customer?.aiNotes ||
    (customer ? `Customer ${customer.id} (${customer.name}) has an elevated churn risk of ${customer.churnProb}%. The primary driver is their ${customer.contractType} contract combined with recent billing tier changes ($${customer.monthlyCharges}/mo) and pending support tickets. Converting this customer to an annual commitment with a 15% rate freeze addresses root financial friction.` : '')
  );
  const [isExplaining, setIsExplaining] = useState<boolean>(false);

  if (!customer || customers.length === 0) {
    return (
      <div className="p-12 rounded-3xl bg-[#181818] border border-[#262626] text-center space-y-4 max-w-2xl mx-auto my-8">
        <div className="w-16 h-16 rounded-2xl bg-blue-500/10 text-[#3b82f6] flex items-center justify-center mx-auto">
          <BrainCircuit className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-black text-white">No Customer Selected for SHAP Explainability</h2>
        <p className="text-xs text-[#8e8d8a] max-w-md mx-auto">
          Upload a dataset to run tree-based Shapley feature attributions and inspect individualized churn drivers.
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

  // Fetch AI explanation on customer change or re-generate
  const fetchExplanation = async () => {
    setIsExplaining(true);
    try {
      const res = await fetch('/api/explain-churn', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: customer.name,
          churnProb: customer.churnProb,
          contractType: customer.contractType,
          monthlyCharges: `$${customer.monthlyCharges.toFixed(2)}`,
          factors: customer.shapFactors
        })
      });
      const data = await res.json();
      if (data.explanation) {
        setAiExplanation(data.explanation);
      }
    } catch (err) {
      console.error('Error fetching explanation:', err);
    } finally {
      setIsExplaining(false);
    }
  };

  useEffect(() => {
    if (customer) {
      fetchExplanation();
    }
  }, [customer.id]);

  const isHigh = customer.riskLevel === 'High';
  const isMed = customer.riskLevel === 'Medium';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-3xl bg-[#1c1b1b] border border-[#262626]">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#3b82f6] uppercase tracking-wider mb-1">
            <BrainCircuit className="w-4 h-4" />
            <span>Explainable AI & ML Performance Suite</span>
          </div>
          <h1 className="text-xl font-black text-white">Shapley Values & Model Benchmark Intelligence</h1>
          <p className="text-xs text-[#8e8d8a] mt-1">
            Deconstruct black-box machine learning predictions into transparent, actionable feature influence attributions.
          </p>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex items-center gap-1.5 p-1 bg-[#141414] rounded-2xl border border-[#2e2e2e]">
          <button
            onClick={() => setActiveSubTab('individual')}
            className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
              activeSubTab === 'individual' ? 'bg-[#0052cc] text-white shadow-md shadow-blue-500/20' : 'text-[#777] hover:text-white'
            }`}
          >
            Individual SHAP
          </button>
          <button
            onClick={() => setActiveSubTab('global')}
            className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
              activeSubTab === 'global' ? 'bg-[#0052cc] text-white shadow-md shadow-blue-500/20' : 'text-[#777] hover:text-white'
            }`}
          >
            Global Feature Importance
          </button>
          <button
            onClick={() => setActiveSubTab('models')}
            className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
              activeSubTab === 'models' ? 'bg-[#0052cc] text-white shadow-md shadow-blue-500/20' : 'text-[#777] hover:text-white'
            }`}
          >
            Model Benchmarks
          </button>
        </div>
      </div>

      {/* SUB-VIEW 1: INDIVIDUAL CUSTOMER SHAP */}
      {activeSubTab === 'individual' && (
        <div className="space-y-6">
          {/* Customer Metadata Bar */}
          <div className="p-6 rounded-3xl bg-[#1c1b1b] border border-[#262626] shadow-lg grid grid-cols-2 md:grid-cols-5 gap-4">
            <div>
              <p className="text-[10px] font-bold text-[#8e8d8a] uppercase tracking-wider">Account Under Inspection</p>
              <p className="text-base font-extrabold text-white mt-0.5">{customer.name}</p>
              <p className="text-[11px] text-[#3b82f6] font-medium">{customer.company}</p>
            </div>

            <div>
              <p className="text-[10px] font-bold text-[#8e8d8a] uppercase tracking-wider">Churn Risk Score</p>
              <div className="flex items-center gap-2 mt-0.5">
                <span className={`text-xl font-black ${isHigh ? 'text-rose-400' : isMed ? 'text-amber-400' : 'text-emerald-400'}`}>
                  {customer.churnProb}%
                </span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                  isHigh ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                }`}>
                  {customer.riskLevel} Risk
                </span>
              </div>
            </div>

            <div>
              <p className="text-[10px] font-bold text-[#8e8d8a] uppercase tracking-wider">Account Tenure</p>
              <p className="text-base font-black text-white mt-0.5">{customer.tenureMonths} Months</p>
              <p className="text-[11px] text-[#8e8d8a]">Contract: {customer.contractType}</p>
            </div>

            <div>
              <p className="text-[10px] font-bold text-[#8e8d8a] uppercase tracking-wider">Monthly MRR</p>
              <p className="text-base font-black text-white mt-0.5">${customer.monthlyCharges.toFixed(2)}</p>
              <p className="text-[11px] text-[#8e8d8a]">Total: ${customer.totalCharges.toFixed(2)}</p>
            </div>

            <div className="col-span-2 md:col-span-1 flex items-center justify-end">
              <select
                value={customer.id}
                onChange={(e) => {
                  const found = customers.find(c => c.id === e.target.value);
                  if (found) onSelectCustomer(found);
                }}
                className="w-full bg-[#141414] border border-[#2e2e2e] focus:border-[#3b82f6] rounded-xl px-3 py-2 text-xs font-bold text-white focus:outline-none"
              >
                {customers.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.id} - {c.name} ({c.riskLevel} Risk {c.churnProb}%)
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Main Grid: SHAP Breakdown & Gemini AI Narrative */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Column: Why This Customer Is At Risk */}
            <div className="lg:col-span-7 p-6 rounded-3xl bg-[#1c1b1b] border border-[#262626] space-y-6">
              <div className="flex items-center justify-between border-b border-[#262626] pb-4">
                <div>
                  <h2 className="text-base font-extrabold text-white">Why This Customer Is At Risk</h2>
                  <p className="text-xs text-[#8e8d8a]">SHAP Feature Influence Attribution (Individual Waterfall)</p>
                </div>
                <span className="text-[10px] px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-300 font-bold border border-blue-500/20">
                  SHAP Explainer Active
                </span>
              </div>

              <div className="space-y-3.5">
                {customer.shapFactors.map((factor) => {
                  const isPositiveRisk = factor.impact > 0;
                  return (
                    <div key={factor.id} className="p-4 rounded-2xl bg-[#171717] border border-[#282828] space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                          {isPositiveRisk ? (
                            <TrendingUp className="w-4 h-4 text-rose-400 shrink-0" />
                          ) : (
                            <TrendingDown className="w-4 h-4 text-emerald-400 shrink-0" />
                          )}
                          <span className="font-extrabold text-white">{factor.name}</span>
                        </div>

                        <span className={`font-black text-xs ${isPositiveRisk ? 'text-rose-400' : 'text-emerald-400'}`}>
                          {isPositiveRisk ? `+${factor.impact.toFixed(2)}` : factor.impact.toFixed(2)} Impact
                        </span>
                      </div>

                      <p className="text-[11px] text-[#aaa]">{factor.detail}</p>

                      <div className="w-full h-2 rounded-full bg-[#222] overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            isPositiveRisk ? 'bg-gradient-to-r from-rose-600 to-rose-400' : 'bg-gradient-to-r from-emerald-600 to-emerald-400'
                          }`}
                          style={{ width: `${Math.min(Math.abs(factor.impact) * 220, 100)}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Column: AI Natural Language Summary */}
            <div className="lg:col-span-5 space-y-6">
              <div className="p-6 rounded-3xl bg-[#1c1b1b] border border-[#262626] space-y-4">
                <div className="flex items-center justify-between border-b border-[#262626] pb-4">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#3b82f6]" />
                    <h3 className="text-base font-extrabold text-white">AI Plain-Language Summary</h3>
                  </div>
                  <button
                    onClick={fetchExplanation}
                    disabled={isExplaining}
                    className="p-1.5 rounded-lg bg-[#252525] hover:bg-[#303030] text-[#a3a19e] hover:text-white transition-colors cursor-pointer"
                  >
                    <RefreshCw className={`w-4 h-4 text-[#3b82f6] ${isExplaining ? 'animate-spin' : ''}`} />
                  </button>
                </div>

                <div className="p-4 rounded-2xl bg-[#151515] border border-[#262626] text-xs text-[#ddd] leading-relaxed min-h-[140px]">
                  {isExplaining ? (
                    <div className="flex items-center gap-2 text-blue-300 my-auto py-8">
                      <RefreshCw className="w-4 h-4 animate-spin text-[#3b82f6]" />
                      <span>Synthesizing SHAP explanations with Gemini AI...</span>
                    </div>
                  ) : (
                    <p className="leading-relaxed whitespace-pre-line">{aiExplanation}</p>
                  )}
                </div>
              </div>

              {/* Recommended Retention Strategy Trigger Card */}
              <div className="p-6 rounded-3xl bg-gradient-to-br from-[#1c2a42] to-[#1c1b1b] border border-[#2c4266] space-y-4">
                <div className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-[#60a5fa]" />
                  <h3 className="text-base font-extrabold text-white">Recommended Retention Strategy</h3>
                </div>

                <div className="space-y-2">
                  <span className="px-3 py-1 rounded-xl bg-blue-500/20 text-blue-300 font-bold text-xs border border-blue-500/30">
                    {customer.recommendedAction || '15% Discount on Annual Plan'}
                  </span>
                  <p className="text-xs text-[#a3a19e] leading-relaxed">
                    Target the top SHAP risk driver (+{customer.shapFactors[0]?.impact || '0.34'}) with targeted pricing or white-glove onboarding.
                  </p>
                </div>

                <button
                  onClick={() => setActiveTab('campaigns')}
                  className="w-full py-3 rounded-xl bg-[#0052cc] hover:bg-[#3b82f6] text-white text-xs font-extrabold shadow-md flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Generate Multi-Channel Campaign</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUB-VIEW 2: GLOBAL FEATURE IMPORTANCE */}
      {activeSubTab === 'global' && (
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-[#1c1b1b] border border-[#262626] space-y-4">
            <div>
              <h3 className="text-base font-black text-white">Global SHAP Feature Importance</h3>
              <p className="text-xs text-[#8e8d8a]">
                Relative importance of features across the entire portfolio dataset in driving churn probabilities.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              {GLOBAL_FEATURE_IMPORTANCE.map((feat, idx) => {
                const isRisk = feat.importance > 0;
                return (
                  <div key={idx} className="p-4 rounded-2xl bg-[#171717] border border-[#282828] space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-white">{feat.name}</span>
                      <span className={`font-black ${isRisk ? 'text-rose-400' : 'text-emerald-400'}`}>
                        {isRisk ? `+${(feat.importance * 100).toFixed(0)}% Risk Impact` : `${(feat.importance * 100).toFixed(0)}% Retention Anchor`}
                      </span>
                    </div>

                    <div className="w-full h-2.5 rounded-full bg-[#222] overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${Math.abs(feat.importance) * 200}%`,
                          backgroundColor: feat.color
                        }}
                      />
                    </div>
                    <p className="text-[10px] text-[#777]">{feat.impactType}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* SUB-VIEW 3: MODEL BENCHMARK COMPARISON */}
      {activeSubTab === 'models' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {MODEL_BENCHMARKS.map((m, idx) => (
              <div
                key={idx}
                className={`p-6 rounded-3xl border space-y-4 relative ${
                  m.status === 'Optimal'
                    ? 'bg-blue-950/20 border-[#3b82f6] shadow-xl shadow-blue-500/10 ring-1 ring-blue-500/40'
                    : 'bg-[#1c1b1b] border-[#292929]'
                }`}
              >
                {m.status === 'Optimal' && (
                  <span className="absolute top-4 right-4 px-2.5 py-0.5 rounded-full bg-blue-500 text-white text-[10px] font-black uppercase">
                    Active
                  </span>
                )}

                <div>
                  <h3 className="text-base font-black text-white">{m.model}</h3>
                  <p className="text-xs text-[#8e8d8a] mt-0.5">Inference Latency: {m.latency}</p>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 text-xs">
                  <div className="p-2.5 rounded-xl bg-[#141414] border border-[#242424]">
                    <p className="text-[10px] text-[#8e8d8a] font-bold uppercase">Accuracy</p>
                    <p className="text-base font-black text-white mt-0.5">{m.accuracy}%</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#141414] border border-[#242424]">
                    <p className="text-[10px] text-[#8e8d8a] font-bold uppercase">ROC-AUC</p>
                    <p className="text-base font-black text-[#3b82f6] mt-0.5">{m.rocAuc}</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#141414] border border-[#242424]">
                    <p className="text-[10px] text-[#8e8d8a] font-bold uppercase">Precision</p>
                    <p className="text-sm font-black text-white mt-0.5">{m.precision}%</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#141414] border border-[#242424]">
                    <p className="text-[10px] text-[#8e8d8a] font-bold uppercase">Recall</p>
                    <p className="text-sm font-black text-white mt-0.5">{m.recall}%</p>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#262626] flex items-center justify-between text-[11px]">
                  <span className="text-[#8e8d8a]">F1 Score:</span>
                  <span className="font-extrabold text-white">{m.f1Score}%</span>
                </div>
              </div>
            ))}
          </div>

          <div className="p-6 rounded-3xl bg-[#1c1b1b] border border-[#262626] flex items-center justify-between text-xs">
            <div className="flex items-center gap-3">
              <Cpu className="w-5 h-5 text-emerald-400" />
              <div>
                <p className="font-bold text-white">XGBoost Classifier selected as primary ensemble</p>
                <p className="text-[11px] text-[#8e8d8a]">Delivers 93.6% recall to minimize false negatives in high-risk customer segments.</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
