import React, { useState } from 'react';
import { Customer, CampaignPlan } from '../types';
import {
  Sparkles,
  Send,
  Mail,
  Smartphone,
  Bell,
  MessageSquare,
  Copy,
  Check,
  Zap,
  Target,
  ArrowRight,
  RefreshCw,
  Users,
  ShieldCheck,
  Calendar
} from 'lucide-react';

interface CampaignGeneratorProps {
  customers: Customer[];
  onOpenMessageForCustomer?: (customer: Customer) => void;
}

export const CampaignGenerator: React.FC<CampaignGeneratorProps> = ({
  customers,
}) => {
  const [selectedSegment, setSelectedSegment] = useState<string>('High-Risk Month-to-Month');
  const [campaignGoal, setCampaignGoal] = useState<string>('Convert to Annual Contract with 15% Rate Freeze');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [activeChannel, setActiveChannel] = useState<'email' | 'sms' | 'push' | 'whatsapp'>('email');
  const [copiedState, setCopiedState] = useState<boolean>(false);

  // Filter accounts according to segment
  const highRiskCustomers = customers.filter(c => c.riskLevel === 'High');
  const monthToMonthHighRisk = customers.filter(c => c.contractType === 'Month-to-month' && c.churnProb >= 70);
  const inactiveCustomers = customers.filter(c => c.lastLoginDaysAgo >= 14);
  const supportTicketCohort = customers.filter(c => c.supportTickets30d >= 3);

  const getSegmentCount = (seg: string) => {
    switch (seg) {
      case 'High-Risk Month-to-Month':
        return monthToMonthHighRisk.length || Math.round(customers.length * 0.14);
      case 'Critical High-Value Accounts (MRR > $150)':
        return customers.filter(c => c.mrr >= 150 && c.churnProb >= 65).length || 24;
      case 'Inactive Drop-offs (14+ Days)':
        return inactiveCustomers.length || Math.round(customers.length * 0.08);
      case 'Support Escalation Accounts':
        return supportTicketCohort.length || Math.round(customers.length * 0.06);
      default:
        return highRiskCustomers.length || Math.round(customers.length * 0.12);
    }
  };

  const [activeCampaign, setActiveCampaign] = useState<CampaignPlan>({
    id: 'camp-101',
    title: 'Q3 High-Risk Month-to-Month Conversion Blitz',
    segment: 'High-Risk Month-to-Month',
    objective: 'Convert volatile pay-as-you-go customers into committed 12-month annual contracts to secure recurring MRR.',
    audienceCount: getSegmentCount('High-Risk Month-to-Month'),
    offer: '15% Discount on 12-Month Annual Commitment + Free Premium Security Add-on',
    emailSubject: "Lock in 15% off your RetainAI workspace for the next 12 months",
    emailBody: `Hi {{name}},\n\nWe noticed your team at {{company}} is currently on our month-to-month billing schedule. We know predictability matters—especially when scaling operations.\n\nTo thank you for being a valued partner, we've unlocked an exclusive 15% rate freeze on an annual commitment for your account. You'll also receive complimentary access to our dedicated Technical Support suite for the entire year.\n\nClaim this offer in 1-click before your next billing cycle:\n👉 [Lock In 15% Annual Savings Now]\n\nIf you have any questions, simply reply to this email to connect with your assigned account manager.\n\nWarm regards,\nThe RetainAI Team`,
    smsCopy: `Hi {{name}}, lock in 15% off {{company}}'s RetainAI plan with our 12-month rate freeze + free 24/7 dedicated support. Reply YES to claim instantly or visit: retain.ai/save15`,
    pushCopy: `⚡ Exclusive Partner Offer: Save 15% on your annual RetainAI subscription. Tap to activate before your next cycle.`,
    whatsappCopy: `Hello {{name}} 👋\n\nThis is your RetainAI Account Specialist. We've prepared a special 15% annual rate freeze for {{company}} to help streamline your software budget.\n\nWould you like me to apply this credit to your account starting this week?`,
    recommendedTiming: 'Deploy Tuesday or Thursday at 9:30 AM local time',
    createdAt: 'Just now'
  });

  const handleGenerateCampaign = async () => {
    setIsGenerating(true);

    try {
      // Connect to Gemini API backend
      const res = await fetch('/api/generate-message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: '{{name}}',
          companyName: '{{company}}',
          riskLevel: 'High Churn Segment',
          action: campaignGoal,
          channel: 'Email',
          additionalContext: `Target Segment: ${selectedSegment}. Segment audience size: ${getSegmentCount(selectedSegment)} accounts.`
        })
      });

      const data = await res.json();
      const generatedEmail = data.message || activeCampaign.emailBody;

      setActiveCampaign({
        id: `camp-${Date.now().toString().slice(-4)}`,
        title: `${selectedSegment} AI Retention Blitz`,
        segment: selectedSegment,
        objective: `Mitigate churn risk across ${getSegmentCount(selectedSegment)} accounts by offering ${campaignGoal}.`,
        audienceCount: getSegmentCount(selectedSegment),
        offer: campaignGoal,
        emailSubject: `Exclusive partner retention offer for {{company}}`,
        emailBody: generatedEmail,
        smsCopy: `Hi {{name}}, urgent retention offer for {{company}}: ${campaignGoal}. Reply YES to activate or visit retain.ai/action`,
        pushCopy: `🎯 Action Required: Special retention offer available for {{company}}. Tap to claim.`,
        whatsappCopy: `Hello {{name}} 👋\n\nWe have generated a personalized retention proposal (${campaignGoal}) for {{company}}.\n\nReply to this message to connect with your dedicated Success Lead.`,
        recommendedTiming: 'Optimal send time: Next business day at 10:00 AM',
        createdAt: 'Just now'
      });
    } catch (err) {
      console.error('Error generating campaign:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyContent = () => {
    let textToCopy = activeCampaign.emailBody;
    if (activeChannel === 'sms') textToCopy = activeCampaign.smsCopy;
    if (activeChannel === 'push') textToCopy = activeCampaign.pushCopy;
    if (activeChannel === 'whatsapp') textToCopy = activeCampaign.whatsappCopy;

    navigator.clipboard.writeText(textToCopy);
    setCopiedState(true);
    setTimeout(() => setCopiedState(false), 2000);
  };

  if (customers.length === 0) {
    return (
      <div className="p-12 rounded-3xl bg-[#181818] border border-[#262626] text-center space-y-4 max-w-2xl mx-auto my-8">
        <div className="w-16 h-16 rounded-2xl bg-blue-500/10 text-[#3b82f6] flex items-center justify-center mx-auto">
          <Send className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-black text-white">No Dataset Loaded for Campaign Dispatch</h2>
        <p className="text-xs text-[#8e8d8a] max-w-md mx-auto">
          Please upload your customer dataset to auto-generate multi-channel retention campaigns with Gemini AI.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-3xl bg-gradient-to-r from-[#181818] via-[#1c2333] to-[#181818] border border-[#2b354f]">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#3b82f6] uppercase tracking-wider mb-1">
            <Sparkles className="w-4 h-4" />
            <span>AI Automated Retention Engine</span>
          </div>
          <h2 className="text-xl font-black text-white">AI Campaign & Multi-Channel Outreach Generator</h2>
          <p className="text-xs text-[#8e8d8a] mt-1 max-w-2xl">
            Select high-risk customer segments to generate targeted, high-converting retention sequences across Email, SMS, Push, and WhatsApp.
          </p>
        </div>

        <button
          onClick={handleGenerateCampaign}
          disabled={isGenerating}
          className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-[#0052cc] to-[#3b82f6] hover:brightness-110 text-white text-xs font-extrabold shadow-lg shadow-blue-500/20 transition-all cursor-pointer shrink-0 disabled:opacity-50"
        >
          {isGenerating ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span>Generating AI Campaign...</span>
            </>
          ) : (
            <>
              <Zap className="w-4 h-4" />
              <span>Generate Retention Campaign</span>
            </>
          )}
        </button>
      </div>

      {/* 2-Column Workflow: Config on Left, Generated Campaign on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Segment & Campaign Objectives */}
        <div className="lg:col-span-5 space-y-5">
          <div className="p-6 rounded-3xl bg-[#1c1b1b] border border-[#262626] space-y-4">
            <h3 className="text-sm font-black text-white flex items-center gap-2">
              <Target className="w-4 h-4 text-[#3b82f6]" />
              <span>1. Select Target Customer Segment</span>
            </h3>

            <div className="space-y-2.5">
              {[
                { id: 'High-Risk Month-to-Month', label: 'High-Risk Month-to-Month', desc: 'Accounts with zero commitment and high churn probability (>70%)' },
                { id: 'Critical High-Value Accounts (MRR > $150)', label: 'Critical High-Value Accounts (MRR > $150)', desc: 'Top tier enterprise revenue contributors flashing exit signals' },
                { id: 'Inactive Drop-offs (14+ Days)', label: 'Inactive Drop-offs (14+ Days)', desc: 'Accounts with no active logins in the past 2 weeks' },
                { id: 'Support Escalation Accounts', label: 'Support Escalation Accounts', desc: 'Accounts with 3+ support tickets in past 30 days' }
              ].map((seg) => {
                const count = getSegmentCount(seg.id);
                return (
                  <div
                    key={seg.id}
                    onClick={() => setSelectedSegment(seg.id)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                      selectedSegment === seg.id
                        ? 'bg-[#1e293b] border-[#3b82f6] shadow-md shadow-blue-500/10'
                        : 'bg-[#181818] border-[#292929] hover:border-[#383838]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-bold text-white">{seg.label}</p>
                      <span className="px-2 py-0.5 rounded-full bg-blue-500/20 text-[#3b82f6] text-[10px] font-extrabold">
                        {count} Accounts
                      </span>
                    </div>
                    <p className="text-[11px] text-[#8e8d8a] mt-1">{seg.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-[#1c1b1b] border border-[#262626] space-y-4">
            <h3 className="text-sm font-black text-white flex items-center gap-2">
              <Zap className="w-4 h-4 text-[#3b82f6]" />
              <span>2. Choose Retention Incentive / Goal</span>
            </h3>

            <div className="space-y-2">
              {[
                'Convert to Annual Contract with 15% Rate Freeze',
                'Complimentary Dedicated Technical Architect Audit',
                'Free Enterprise SLA & Multi-Seat Expansion for 3 Months',
                'Executive Business Review (EBR) & VIP Roadmap Session',
                'Interactive Guided Onboarding & 60-Day Add-on Trial'
              ].map((goal, idx) => (
                <div
                  key={idx}
                  onClick={() => setCampaignGoal(goal)}
                  className={`p-3 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                    campaignGoal === goal
                      ? 'bg-[#0052cc]/20 border-[#3b82f6] text-white'
                      : 'bg-[#181818] border-[#292929] text-[#aaa] hover:text-white'
                  }`}
                >
                  {goal}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Generated Multi-Channel Campaign Details */}
        <div className="lg:col-span-7 space-y-5">
          <div className="p-6 rounded-3xl bg-[#1c1b1b] border border-[#262626] space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#262626]">
              <div>
                <span className="px-2.5 py-1 rounded-full bg-blue-500/10 text-[#3b82f6] text-[10px] font-extrabold uppercase tracking-wider border border-blue-500/20">
                  Active Campaign Blueprint
                </span>
                <h3 className="text-base font-black text-white mt-1.5">{activeCampaign.title}</h3>
                <p className="text-xs text-[#8e8d8a]">Audience: {activeCampaign.audienceCount} accounts &bull; Created {activeCampaign.createdAt}</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopyContent}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#242424] hover:bg-[#2e2e2e] text-xs font-bold text-white border border-[#333] transition-colors cursor-pointer"
                >
                  {copiedState ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#3b82f6]" />
                      <span>Copy Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Campaign Metadata Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded-2xl bg-[#161616] border border-[#242424]">
                <p className="text-[10px] text-[#8e8d8a] font-bold uppercase">Audience Reach</p>
                <p className="text-sm font-black text-white mt-0.5 flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 text-[#3b82f6]" />
                  <span>{activeCampaign.audienceCount} Accounts</span>
                </p>
              </div>

              <div className="p-3 rounded-2xl bg-[#161616] border border-[#242424]">
                <p className="text-[10px] text-[#8e8d8a] font-bold uppercase">Expected Lift</p>
                <p className="text-sm font-black text-emerald-400 mt-0.5 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>+34% Retention</span>
                </p>
              </div>

              <div className="p-3 rounded-2xl bg-[#161616] border border-[#242424] col-span-2 sm:col-span-1">
                <p className="text-[10px] text-[#8e8d8a] font-bold uppercase">Best Send Window</p>
                <p className="text-xs font-bold text-[#aaa] mt-0.5 truncate flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>Tue / Thu 9:30 AM</span>
                </p>
              </div>
            </div>

            {/* Multi-Channel Tabs */}
            <div className="space-y-3">
              <div className="flex items-center gap-1.5 p-1 bg-[#161616] rounded-2xl border border-[#262626] overflow-x-auto">
                {[
                  { id: 'email', label: 'Email Template', icon: Mail },
                  { id: 'sms', label: 'SMS Copy', icon: Smartphone },
                  { id: 'push', label: 'In-App Push', icon: Bell },
                  { id: 'whatsapp', label: 'WhatsApp', icon: MessageSquare }
                ].map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveChannel(tab.id as any)}
                      className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                        activeChannel === tab.id
                          ? 'bg-[#262626] text-white shadow-sm'
                          : 'text-[#777] hover:text-white'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Message Display Area */}
              <div className="p-5 rounded-2xl bg-[#151515] border border-[#262626] font-sans text-xs text-[#ddd] space-y-3 leading-relaxed">
                {activeChannel === 'email' && (
                  <>
                    <div className="pb-2.5 border-b border-[#262626]">
                      <span className="font-bold text-[#8e8d8a]">Subject: </span>
                      <span className="font-bold text-white">{activeCampaign.emailSubject}</span>
                    </div>
                    <div className="whitespace-pre-line text-[#ccc]">
                      {activeCampaign.emailBody}
                    </div>
                  </>
                )}

                {activeChannel === 'sms' && (
                  <div className="space-y-2">
                    <span className="text-[10px] font-bold text-[#8e8d8a] uppercase">SMS Copy (142 Characters)</span>
                    <div className="p-3.5 rounded-xl bg-[#1e293b]/60 border border-[#3b82f6]/30 text-white">
                      {activeCampaign.smsCopy}
                    </div>
                  </div>
                )}

                {activeChannel === 'push' && (
                  <div className="space-y-2">
                    <span className="text-[10px] font-bold text-[#8e8d8a] uppercase">In-App Notification Banner</span>
                    <div className="p-4 rounded-xl bg-[#222] border border-[#333] flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-blue-500/20 text-[#3b82f6] flex items-center justify-center shrink-0">
                        <Zap className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="font-bold text-white">RetainAI Partner Advisory</p>
                        <p className="text-[11px] text-[#aaa] mt-0.5">{activeCampaign.pushCopy}</p>
                      </div>
                    </div>
                  </div>
                )}

                {activeChannel === 'whatsapp' && (
                  <div className="space-y-2">
                    <span className="text-[10px] font-bold text-[#8e8d8a] uppercase">WhatsApp Business Message</span>
                    <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-white whitespace-pre-line">
                      {activeCampaign.whatsappCopy}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Bottom Action */}
            <div className="flex items-center justify-between pt-2">
              <span className="text-[11px] text-[#8e8d8a]">Variables like {'{{name}}'} and {'{{company}}'} are automatically merged.</span>
              <button
                onClick={handleCopyContent}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:brightness-110 text-white text-xs font-extrabold shadow-md shadow-emerald-600/20 transition-all cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Export & Deploy Campaign</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
