import React, { useState } from 'react';
import { Customer, RetentionStrategy } from '../types';
import { RETENTION_STRATEGIES } from '../data/mockData';
import {
  Sparkles,
  Send,
  Copy,
  Check,
  RefreshCw,
  Mail,
  MessageSquare,
  ChevronRight,
  Zap,
  Info,
  ShieldAlert,
  Sliders
} from 'lucide-react';

interface AIRecommendationsProps {
  customers: Customer[];
  selectedCustomer: Customer | null;
  onSelectCustomer: (c: Customer) => void;
}

export const AIRecommendations: React.FC<AIRecommendationsProps> = ({
  customers,
  selectedCustomer,
  onSelectCustomer,
}) => {
  // Current active customer in generator
  const currentCustomer = selectedCustomer || customers[0];

  const [selectedStrategy, setSelectedStrategy] = useState<RetentionStrategy>(RETENTION_STRATEGIES[0]);
  const [selectedAction, setSelectedAction] = useState<string>(RETENTION_STRATEGIES[0].recommendedAction);
  const [channel, setChannel] = useState<'Email' | 'SMS'>('Email');
  const [customNotes, setCustomNotes] = useState<string>('');

  // Generated message state
  const [generatedDraft, setGeneratedDraft] = useState<string>(
    `Hi ${currentCustomer?.name || 'Alex'},\n\nWe've noticed you haven't been logging into RetainAI as frequently over the past month. We value ${currentCustomer?.company || 'TechCorp Inc.'}'s partnership and want to ensure you're getting the absolute most out of our platform.\n\nTo help re-align our tools with your current quarterly goals, I'd like to offer a complimentary strategy session with one of our senior success managers. Additionally, as a token of our appreciation for your continued trust, we'd like to apply a 15% discount to your next billing cycle.\n\nPlease let me know if you have 15 minutes this Thursday to connect.\n\nBest regards,\nThe RetainAI Success Team`
  );

  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [outreachSent, setOutreachSent] = useState<boolean>(false);

  if (customers.length === 0 || !currentCustomer) {
    return (
      <div className="p-12 rounded-3xl bg-[#181818] border border-[#262626] text-center space-y-4 max-w-2xl mx-auto my-8">
        <div className="w-16 h-16 rounded-2xl bg-blue-500/10 text-[#3b82f6] flex items-center justify-center mx-auto">
          <Sparkles className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-black text-white">No Customers Loaded for Retention Actions</h2>
        <p className="text-xs text-[#8e8d8a] max-w-md mx-auto">
          Upload a customer dataset to draft automated AI playbooks, win-back emails, and incentive discounts.
        </p>
      </div>
    );
  }

  const handleStrategyClick = (strat: RetentionStrategy) => {
    setSelectedStrategy(strat);
    setSelectedAction(strat.recommendedAction);
    const ch = strat.defaultChannel === 'SMS' ? 'SMS' : 'Email';
    setChannel(ch);
    handleGenerateMessage(strat.recommendedAction, ch);
  };

  const handleGenerateMessage = async (actionToUse?: string, channelToUse?: 'Email' | 'SMS') => {
    setIsGenerating(true);
    setOutreachSent(false);
    try {
      const res = await fetch('/api/generate-message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: currentCustomer.name,
          companyName: currentCustomer.company,
          riskLevel: `${currentCustomer.riskLevel} (${currentCustomer.churnProb}% Churn Prob.)`,
          action: actionToUse || selectedAction,
          channel: channelToUse || channel,
          additionalContext: customNotes
        }),
      });
      const data = await res.json();
      if (data.message) {
        setGeneratedDraft(data.message);
      }
    } catch (err) {
      console.error('Error calling generate-message:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedDraft);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSendToOutreach = () => {
    setOutreachSent(true);
    setTimeout(() => setOutreachSent(false), 4000);
  };

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold text-[#4d8eff] uppercase tracking-wider">
          <Sparkles className="w-4 h-4 text-[#4d8eff]" />
          <span>AI Retention Playbooks</span>
        </div>
        <h1 className="text-3xl font-black text-white tracking-tight flex items-center gap-3">
          AI Retention Recommendations
        </h1>
        <p className="text-xs text-[#a3a19e] max-w-2xl leading-relaxed">
          Turn churn predictions into high-conversion retention strategies. Deploy automated personalized outreach powered by Gemini AI.
        </p>
      </div>

      {/* Suggested Interventions Bento Grid */}
      <div className="space-y-4">
        <h2 className="text-sm font-extrabold text-white uppercase tracking-wider text-[#8e8d8a]">
          Suggested Interventions
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {RETENTION_STRATEGIES.map((strat) => {
            const isSelected = selectedStrategy.id === strat.id;
            return (
              <div
                key={strat.id}
                onClick={() => handleStrategyClick(strat)}
                className={`p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between relative overflow-hidden group ${
                  isSelected
                    ? 'bg-[#222121] border-[#4d8eff] shadow-lg shadow-blue-500/10'
                    : 'bg-[#1c1b1b] border-[#262626] hover:border-[#3a3a3a] hover:bg-[#202020]'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                      strat.badge === 'High Impact'
                        ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                        : 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                    }`}>
                      {strat.badge}
                    </span>
                    <span className="text-[10px] font-bold text-emerald-400">{strat.estimatedSuccessRate}</span>
                  </div>

                  <h3 className="text-base font-extrabold text-white group-hover:text-[#4d8eff] transition-colors">
                    {strat.title}
                  </h3>

                  <div className="space-y-2 text-xs">
                    <div>
                      <p className="text-[10px] font-bold text-[#8e8d8a] uppercase">Target Segment</p>
                      <p className="text-[#b8b5b0] text-[11px] leading-snug">{strat.targetSegment}</p>
                    </div>

                    <div>
                      <p className="text-[10px] font-bold text-[#8e8d8a] uppercase">Recommended Action</p>
                      <p className="text-blue-300 text-[11px] font-medium leading-snug">{strat.recommendedAction}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-[#2a2a2a] flex items-center justify-between text-xs font-bold text-[#4d8eff]">
                  <span>Apply Strategy</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* AI Communication Generator Split Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-4">
        {/* Left Form Panel */}
        <div className="lg:col-span-5 p-6 rounded-2xl bg-[#1c1b1b] border border-[#262626] space-y-5">
          <div className="flex items-center gap-2 border-b border-[#262626] pb-4">
            <Zap className="w-4 h-4 text-[#4d8eff]" />
            <h2 className="text-base font-extrabold text-white">AI Communication Generator</h2>
          </div>

          {/* Select Customer */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#a3a19e] uppercase tracking-wider">
              Select Customer Profile
            </label>
            <select
              value={currentCustomer.id}
              onChange={(e) => {
                const found = customers.find(c => c.id === e.target.value);
                if (found) {
                  onSelectCustomer(found);
                }
              }}
              className="w-full bg-[#222222] border border-[#2e2e2e] focus:border-[#4d8eff] rounded-xl px-3.5 py-2.5 text-xs font-bold text-white focus:outline-none"
            >
              {customers.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} — {c.company} ({c.riskLevel} Risk {c.churnProb}%)
                </option>
              ))}
            </select>
          </div>

          {/* Customer Risk Summary Badge */}
          <div className="p-3.5 rounded-xl bg-[#222121] border border-[#2d2d2d] flex items-center justify-between text-xs">
            <div>
              <p className="text-[10px] font-bold text-[#8e8d8a] uppercase">Current Risk Profile</p>
              <p className="font-extrabold text-white mt-0.5">{currentCustomer.name} ({currentCustomer.company})</p>
            </div>
            <span className={`px-2.5 py-1 rounded-full text-xs font-black ${
              currentCustomer.riskLevel === 'High'
                ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
            }`}>
              {currentCustomer.churnProb}% Churn Risk
            </span>
          </div>

          {/* Select Retention Offer / Action */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#a3a19e] uppercase tracking-wider">
              Retention Offer / Incentive
            </label>
            <select
              value={selectedAction}
              onChange={(e) => setSelectedAction(e.target.value)}
              className="w-full bg-[#222222] border border-[#2e2e2e] focus:border-[#4d8eff] rounded-xl px-3.5 py-2.5 text-xs font-semibold text-white focus:outline-none"
            >
              <option value="15% Discount on Annual Plan">15% Discount on Annual Lock-in</option>
              <option value="Free 1-on-1 Technical Strategy Session">Free 1-on-1 Strategy & Architecture Session</option>
              <option value="3 Months Free Feature Upgrade (API Limits)">3 Months Free Tier Upgrade (Elevated Limits)</option>
              <option value="Dedicated Account Manager Assignment">Dedicated Senior Success Manager Assignment</option>
            </select>
          </div>

          {/* Channel Radio Buttons */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#a3a19e] uppercase tracking-wider">
              Outreach Channel
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setChannel('Email')}
                className={`flex items-center justify-center gap-2 p-3 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                  channel === 'Email'
                    ? 'bg-[#0052cc] border-[#4d8eff] text-white shadow-md'
                    : 'bg-[#222222] border-[#2e2e2e] text-[#a3a19e] hover:text-white'
                }`}
              >
                <Mail className="w-4 h-4" />
                <span>Email Outreach</span>
              </button>

              <button
                type="button"
                onClick={() => setChannel('SMS')}
                className={`flex items-center justify-center gap-2 p-3 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                  channel === 'SMS'
                    ? 'bg-[#0052cc] border-[#4d8eff] text-white shadow-md'
                    : 'bg-[#222222] border-[#2e2e2e] text-[#a3a19e] hover:text-white'
                }`}
              >
                <MessageSquare className="w-4 h-4" />
                <span>SMS Alert</span>
              </button>
            </div>
          </div>

          {/* Additional Notes */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#a3a19e] uppercase tracking-wider">
              Custom Context / Notes (Optional)
            </label>
            <input
              type="text"
              value={customNotes}
              onChange={(e) => setCustomNotes(e.target.value)}
              placeholder="e.g. Mention their recent 4 support tickets or Q3 renewal..."
              className="w-full bg-[#222222] border border-[#2e2e2e] focus:border-[#4d8eff] rounded-xl px-3.5 py-2 text-xs text-white placeholder-[#666] focus:outline-none"
            />
          </div>

          {/* Generate Button */}
          <button
            onClick={() => handleGenerateMessage()}
            disabled={isGenerating}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-[#0052cc] via-[#3b82f6] to-[#60a5fa] hover:brightness-110 text-white text-xs font-extrabold shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {isGenerating ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin text-white" />
                <span>Generating with Gemini AI...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-amber-200" />
                <span>Generate Outreach Draft</span>
              </>
            )}
          </button>
        </div>

        {/* Right Draft Preview Panel */}
        <div className="lg:col-span-7 p-6 rounded-2xl bg-[#1c1b1b] border border-[#262626] flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-[#262626] pb-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
                <h3 className="text-base font-extrabold text-white">Draft Preview</h3>
              </div>

              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-[#252525] text-[10px] font-bold text-[#a3a19e] border border-[#333]">
                  Length: {channel === 'Email' ? 'Optimized for Email' : 'SMS (< 280 chars)'}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-blue-500/20 text-[#60a5fa] text-[10px] font-bold border border-blue-500/30">
                  Gemini 3.6 Flash
                </span>
              </div>
            </div>

            {/* Editable Textarea */}
            <div className="relative">
              <textarea
                value={generatedDraft}
                onChange={(e) => setGeneratedDraft(e.target.value)}
                rows={channel === 'Email' ? 12 : 6}
                className="w-full bg-[#161616] border border-[#282828] focus:border-[#4d8eff] rounded-xl p-4 text-xs font-mono text-[#e5e2e1] leading-relaxed focus:outline-none resize-none"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-4 border-t border-[#262626] flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={() => handleGenerateMessage()}
              disabled={isGenerating}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#252525] hover:bg-[#303030] border border-[#353535] text-xs font-bold text-white transition-colors cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-[#4d8eff] ${isGenerating ? 'animate-spin' : ''}`} />
              <span>Re-Generate</span>
            </button>

            <div className="flex items-center gap-3">
              <button
                onClick={copyToClipboard}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#252525] hover:bg-[#303030] border border-[#353535] text-xs font-bold text-white transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-[#a3a19e]" />}
                <span>{copied ? 'Copied!' : 'Copy'}</span>
              </button>

              <button
                onClick={handleSendToOutreach}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white text-xs font-extrabold shadow-lg shadow-emerald-600/20 transition-all cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send to Outreach Engine</span>
              </button>
            </div>
          </div>

          {outreachSent && (
            <div className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-bold flex items-center gap-2 animate-fade-in">
              <Check className="w-4 h-4 text-emerald-400" />
              <span>Message dispatched to {currentCustomer.name} ({currentCustomer.email}) via {channel}!</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
