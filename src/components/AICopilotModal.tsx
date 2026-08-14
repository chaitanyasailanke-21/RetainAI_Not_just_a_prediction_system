import React, { useState } from 'react';
import { Customer, DatasetStats } from '../types';
import {
  Bot,
  Sparkles,
  Send,
  X,
  User,
  ShieldAlert,
  ArrowRight,
  TrendingDown,
  Layers,
  HelpCircle
} from 'lucide-react';

interface AICopilotModalProps {
  isOpen: boolean;
  onClose: () => void;
  customers: Customer[];
  stats: DatasetStats;
  onSelectCustomer: (customer: Customer) => void;
  setActiveTab: (tab: any) => void;
}

interface Message {
  id: string;
  sender: 'user' | 'copilot';
  text: string;
  timestamp: string;
  suggestedAction?: {
    label: string;
    action: () => void;
  };
}

export const AICopilotModal: React.FC<AICopilotModalProps> = ({
  isOpen,
  onClose,
  customers,
  stats,
  onSelectCustomer,
  setActiveTab
}) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'm-1',
      sender: 'copilot',
      text: `Hello! I am RetainAI Copilot. I'm actively analyzing your current workspace of ${stats.totalCustomers.toLocaleString()} accounts (${stats.highRiskCount} flagged as high-risk with ₹${((stats.mrrAtRisk || 48000) * 80).toLocaleString()} MRR exposure). What would you like to investigate?`,
      timestamp: 'Just now'
    }
  ]);
  const [inputQuery, setInputQuery] = useState<string>('');
  const [isThinking, setIsThinking] = useState<boolean>(false);

  if (!isOpen) return null;

  const quickPrompts = [
    'Which high-value customers should I contact first?',
    'Why is churn concentrated in month-to-month contracts?',
    'What are the strongest SHAP churn drivers across our dataset?',
    'How much revenue can we save with an annual discount campaign?'
  ];

  const handleSend = (queryText?: string) => {
    const text = queryText || inputQuery;
    if (!text.trim()) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: 'Just now'
    };

    setMessages(prev => [...prev, userMsg]);
    setInputQuery('');
    setIsThinking(true);

    setTimeout(() => {
      const q = text.toLowerCase();
      let responseText = '';
      let action: { label: string; action: () => void } | undefined = undefined;

      const highRiskEnterprise = customers.filter(c => c.riskLevel === 'High' && (c.mrr >= 150 || c.monthlyCharges >= 150));
      const monthToMonthCount = customers.filter(c => c.contractType === 'Month-to-month' && c.churnProb >= 70).length;

      if (q.includes('who') || q.includes('contact') || q.includes('first') || q.includes('high-value') || q.includes('priority')) {
        const topAccounts = highRiskEnterprise.slice(0, 3);
        const names = topAccounts.map(a => `${a.name} (${a.company}, ${a.churnProb}% churn risk, $${a.mrr}/mo)`).join('\n• ');
        responseText = `🚨 Based on financial exposure and ML churn probability, your top immediate priority accounts are:\n\n• ${names}\n\nThese accounts represent ₹${(topAccounts.reduce((acc, c) => acc + c.mrr, 0) * 80).toLocaleString()} in monthly revenue. I recommend executive VP intervention or a 15% annual rate freeze.`;
        action = {
          label: 'View High-Risk Directory',
          action: () => {
            setActiveTab('customers');
            onClose();
          }
        };
      } else if (q.includes('why') || q.includes('driver') || q.includes('shap') || q.includes('month-to-month') || q.includes('reason')) {
        responseText = `💡 According to SHAP feature attribution:\n\n1. **Month-to-Month Contracts (+0.35 impact)**: Accounts without multi-year commitments exhibit a 3.4x higher churn velocity.\n2. **High Billing Tiers (+0.28 impact)**: Charges above $110/mo create exit friction without continuous onboarding.\n3. **Support Volatility (+0.22 impact)**: Accounts with ≥3 support tickets in 30 days show rapid dropoff in daily logins.\n\nMitigating Factor: Multi-service integrations (-0.24) and two-year agreements (-0.36) strongly anchor retention.`;
        action = {
          label: 'Open SHAP Explainability',
          action: () => {
            setActiveTab('explainability');
            onClose();
          }
        };
      } else if (q.includes('revenue') || q.includes('save') || q.includes('discount') || q.includes('campaign') || q.includes('opportunity')) {
        const estSavings = Math.round(stats.mrrAtRisk * 0.42);
        responseText = `🎯 By targeting ${monthToMonthCount} high-risk month-to-month accounts with a 15% Annual Conversion Offer, you can protect approximately ₹${(estSavings * 80).toLocaleString()} ($${estSavings.toLocaleString()}/mo) in annual recurring revenue at an estimated 34% campaign success rate.`;
        action = {
          label: 'Launch AI Campaign Generator',
          action: () => {
            setActiveTab('campaigns');
            onClose();
          }
        };
      } else {
        responseText = `I've analyzed your workspace dataset (${stats.totalCustomers} total records). Churn is currently estimated at ${stats.avgChurnProb}%, with ${stats.highRiskCount} accounts requiring proactive retention. You can test individual scenarios in What-If Simulator or deploy a multi-channel AI campaign.`;
        action = {
          label: 'Explore Risk Matrix',
          action: () => {
            setActiveTab('risk-matrix');
            onClose();
          }
        };
      }

      const copilotMsg: Message = {
        id: `bot-${Date.now()}`,
        sender: 'copilot',
        text: responseText,
        timestamp: 'Just now',
        suggestedAction: action
      };

      setMessages(prev => [...prev, copilotMsg]);
      setIsThinking(false);
    }, 700);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-[#1c1b1b] border border-[#2e2e2e] rounded-3xl shadow-2xl overflow-hidden flex flex-col h-[640px]">
        {/* Header */}
        <div className="p-4 border-b border-[#262626] bg-[#222121] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#0052cc] to-[#3b82f6] flex items-center justify-center text-white shadow-md shadow-blue-500/20">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-black text-white flex items-center gap-1.5">
                <span>RetainAI Copilot</span>
                <span className="px-2 py-0.5 rounded-full bg-blue-500/20 text-[#3b82f6] text-[9px] font-black uppercase">
                  Active
                </span>
              </h3>
              <p className="text-[11px] text-[#8e8d8a]">Real-time portfolio intelligence assistant</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-[#8e8d8a] hover:text-white hover:bg-[#2a2a2a] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Message Thread */}
        <div className="flex-1 p-5 overflow-y-auto space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.sender === 'copilot' && (
                <div className="w-7 h-7 rounded-lg bg-blue-500/20 text-[#3b82f6] flex items-center justify-center shrink-0 mt-0.5">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
              )}

              <div
                className={`max-w-[85%] rounded-2xl p-4 text-xs leading-relaxed space-y-2.5 ${
                  msg.sender === 'user'
                    ? 'bg-[#0052cc] text-white font-medium'
                    : 'bg-[#222121] border border-[#2e2e2e] text-[#ddd]'
                }`}
              >
                <div className="whitespace-pre-line">{msg.text}</div>

                {msg.suggestedAction && (
                  <div className="pt-2 border-t border-[#333]">
                    <button
                      onClick={msg.suggestedAction.action}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#2b2b2b] hover:bg-[#383838] text-white text-[11px] font-bold border border-[#444] transition-colors cursor-pointer"
                    >
                      <span>{msg.suggestedAction.label}</span>
                      <ArrowRight className="w-3 h-3 text-[#3b82f6]" />
                    </button>
                  </div>
                )}
              </div>

              {msg.sender === 'user' && (
                <div className="w-7 h-7 rounded-lg bg-[#282828] text-white flex items-center justify-center shrink-0 mt-0.5">
                  <User className="w-3.5 h-3.5 text-[#aaa]" />
                </div>
              )}
            </div>
          ))}

          {isThinking && (
            <div className="flex items-center gap-2 text-xs text-[#3b82f6] animate-pulse">
              <Sparkles className="w-4 h-4 animate-spin" />
              <span>RetainAI Copilot is computing dataset metrics...</span>
            </div>
          )}
        </div>

        {/* Quick Suggestion Chips */}
        <div className="px-4 py-2 bg-[#161616] border-t border-[#262626] overflow-x-auto flex gap-2">
          {quickPrompts.map((p, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(p)}
              className="px-3 py-1 rounded-xl bg-[#222] hover:bg-[#2c2c2c] text-[11px] text-[#aaa] hover:text-white whitespace-nowrap border border-[#303030] transition-colors cursor-pointer"
            >
              {p}
            </button>
          ))}
        </div>

        {/* Input Form */}
        <div className="p-4 border-t border-[#262626] bg-[#222121]">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              placeholder="Ask anything about your customer churn data..."
              className="flex-1 bg-[#161616] border border-[#2e2e2e] focus:border-[#3b82f6] rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
            />
            <button
              type="submit"
              disabled={!inputQuery.trim() || isThinking}
              className="p-2.5 rounded-xl bg-[#0052cc] hover:bg-[#3b82f6] text-white transition-colors cursor-pointer disabled:opacity-40"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
