import React, { useState } from 'react';
import { UserProfile } from '../types';
import {
  Settings,
  Sparkles,
  Shield,
  Bell,
  Database,
  Key,
  Save,
  Moon,
  Sun,
  Type,
  User,
  Building2,
  Mail,
  CheckCircle2,
  Sliders,
  Check,
  Zap,
  Laptop
} from 'lucide-react';

interface SettingsViewProps {
  theme: 'dark' | 'light';
  onToggleTheme: (theme: 'dark' | 'light') => void;
  fontSize: 'sm' | 'md' | 'lg' | 'xl';
  onUpdateFontSize: (size: 'sm' | 'md' | 'lg' | 'xl') => void;
  userProfile?: UserProfile;
  onUpdateProfile?: (profile: Partial<UserProfile>) => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  theme,
  onToggleTheme,
  fontSize,
  onUpdateFontSize,
  userProfile,
  onUpdateProfile,
}) => {
  const [modelThreshold, setModelThreshold] = useState<number>(70);
  const [autoEmailOutreach, setAutoEmailOutreach] = useState<boolean>(true);
  const [userName, setUserName] = useState<string>(userProfile?.name || 'Alex Johnson');
  const [userEmail, setUserEmail] = useState<string>(userProfile?.email || 'alex@techcorp.io');
  const [userCompany, setUserCompany] = useState<string>(userProfile?.company || 'TechCorp Inc.');
  const [userId, setUserId] = useState<string>(userProfile?.userId || 'USR-89241');
  const [industry, setIndustry] = useState<string>(userProfile?.industry || 'SaaS');
  const [saved, setSaved] = useState<boolean>(false);

  const handleSave = () => {
    if (onUpdateProfile) {
      onUpdateProfile({
        name: userName,
        email: userEmail,
        company: userCompany,
        userId: userId,
        industry: industry as any,
        theme: theme,
        fontSize: fontSize,
      });
    }
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const fontSizeOptions = [
    { id: 'sm' as const, label: 'Small', sample: '13.5px Compact', desc: 'Dense data views' },
    { id: 'md' as const, label: 'Medium', sample: '15px Default', desc: 'Standard balance' },
    { id: 'lg' as const, label: 'Large', sample: '17px Readable', desc: 'High legibility' },
    { id: 'xl' as const, label: 'Extra Large', sample: '19px Expanded', desc: 'Maximum contrast' },
  ];

  return (
    <div className="p-4 sm:p-8 space-y-8 max-w-4xl mx-auto">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#262626] pb-6">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2.5">
            <Settings className="w-6 h-6 text-[#3b82f6]" />
            <span>Settings &amp; Preferences</span>
          </h1>
          <p className="text-xs text-[#8e8d8a] mt-1">
            Customize display themes, font sizing, user identity, and AI model risk parameters.
          </p>
        </div>

        <button
          onClick={handleSave}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#0052cc] to-[#3b82f6] hover:brightness-110 text-white text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shadow-md shadow-blue-500/20 shrink-0"
        >
          {saved ? <CheckCircle2 className="w-4 h-4 text-emerald-300" /> : <Save className="w-4 h-4" />}
          <span>{saved ? 'Changes Saved!' : 'Save All Preferences'}</span>
        </button>
      </div>

      {saved && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-3 text-xs text-emerald-300">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>All visual preferences, theme modes, and profile details successfully updated across RetainAI.</span>
        </div>
      )}

      <div className="space-y-6">
        {/* SECTION 1: Appearance (Light vs Dark Mode & Font Sizes) */}
        <div className="p-6 rounded-3xl bg-[#1c1b1b] border border-[#262626] space-y-6">
          <div className="flex items-center gap-2 border-b border-[#262626] pb-3">
            <Sun className="w-4 h-4 text-amber-400" />
            <h3 className="text-sm font-bold text-white">Appearance &amp; Interface Theme</h3>
          </div>

          {/* Light / Dark Mode Toggle */}
          <div className="space-y-3">
            <div>
              <p className="text-xs font-bold text-white">Color Theme</p>
              <p className="text-[11px] text-[#8e8d8a]">Choose between high-contrast Dark Mode and crisp Light Mode.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Dark Mode Card */}
              <div
                onClick={() => onToggleTheme('dark')}
                className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-center justify-between ${
                  theme === 'dark'
                    ? 'border-[#3b82f6] bg-[#161820] shadow-lg shadow-blue-500/10'
                    : 'border-[#2a2a2a] bg-[#141414] hover:border-[#3a3a3a]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#0a0b0d] border border-[#22252e] flex items-center justify-center text-[#60a5fa]">
                    <Moon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white flex items-center gap-1.5">
                      <span>Dark Theme</span>
                      {theme === 'dark' && <span className="text-[10px] px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-300 font-bold">Active</span>}
                    </p>
                    <p className="text-[11px] text-[#8e8d8a]">Deep carbon canvas &amp; glow accents</p>
                  </div>
                </div>
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${theme === 'dark' ? 'border-[#3b82f6] bg-[#3b82f6]' : 'border-[#555]'}`}>
                  {theme === 'dark' && <Check className="w-3 h-3 text-white" />}
                </div>
              </div>

              {/* Light Mode Card */}
              <div
                onClick={() => onToggleTheme('light')}
                className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-center justify-between ${
                  theme === 'light'
                    ? 'border-[#3b82f6] bg-slate-100 shadow-lg shadow-blue-500/10'
                    : 'border-[#2a2a2a] bg-[#141414] hover:border-[#3a3a3a]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white border border-slate-300 flex items-center justify-center text-amber-500">
                    <Sun className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white flex items-center gap-1.5">
                      <span>Light Theme</span>
                      {theme === 'light' && <span className="text-[10px] px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-300 font-bold">Active</span>}
                    </p>
                    <p className="text-[11px] text-[#8e8d8a]">Crisp slate &amp; high contrast text</p>
                  </div>
                </div>
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${theme === 'light' ? 'border-[#3b82f6] bg-[#3b82f6]' : 'border-[#555]'}`}>
                  {theme === 'light' && <Check className="w-3 h-3 text-white" />}
                </div>
              </div>
            </div>
          </div>

          {/* Font Size Adjuster */}
          <div className="space-y-3 pt-4 border-t border-[#262626]">
            <div>
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold text-white flex items-center gap-2">
                  <Type className="w-4 h-4 text-[#3b82f6]" />
                  <span>Typography &amp; Font Size Scaling</span>
                </p>
                <span className="text-xs font-black text-[#3b82f6] uppercase">Current: {fontSize.toUpperCase()}</span>
              </div>
              <p className="text-[11px] text-[#8e8d8a] mt-0.5">Scale typography across all dashboards, data tables, and metrics.</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {fontSizeOptions.map((opt) => {
                const isSelected = fontSize === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onUpdateFontSize(opt.id)}
                    className={`p-3.5 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#3b82f6] bg-[#1a2333] shadow-md'
                        : 'border-[#2a2a2a] bg-[#141414] hover:border-[#383838]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold text-white">{opt.label}</span>
                      <span className={`w-2 h-2 rounded-full ${isSelected ? 'bg-[#3b82f6]' : 'bg-transparent'}`}></span>
                    </div>
                    <p className="text-[11px] font-semibold text-[#3b82f6]">{opt.sample}</p>
                    <p className="text-[10px] text-[#8e8d8a] mt-0.5">{opt.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* SECTION 2: User Account & Identity Details */}
        <div className="p-6 rounded-3xl bg-[#1c1b1b] border border-[#262626] space-y-5">
          <div className="flex items-center gap-2 border-b border-[#262626] pb-3">
            <User className="w-4 h-4 text-[#3b82f6]" />
            <h3 className="text-sm font-bold text-white">User Account &amp; Identity Profile</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#8e8d8a]">User ID (Read-only)</label>
              <div className="relative">
                <input
                  type="text"
                  value={userId}
                  disabled
                  className="w-full bg-[#141414] border border-[#2a2a2a] rounded-xl px-3.5 py-2 text-xs text-[#999] font-mono opacity-80 cursor-not-allowed"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-white">Full Name</label>
              <input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder="Alex Johnson"
                className="w-full bg-[#141414] border border-[#2a2a2a] focus:border-[#3b82f6] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-white">Work Email Address</label>
              <input
                type="email"
                value={userEmail}
                onChange={(e) => setUserEmail(e.target.value)}
                placeholder="alex@techcorp.io"
                className="w-full bg-[#141414] border border-[#2a2a2a] focus:border-[#3b82f6] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-white">Company / Organization</label>
              <input
                type="text"
                value={userCompany}
                onChange={(e) => setUserCompany(e.target.value)}
                placeholder="TechCorp Inc."
                className="w-full bg-[#141414] border border-[#2a2a2a] focus:border-[#3b82f6] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* SECTION 3: AI Model Risk Cutoffs & Integrations */}
        <div className="p-6 rounded-3xl bg-[#1c1b1b] border border-[#262626] space-y-5">
          <div className="flex items-center gap-2 border-b border-[#262626] pb-3">
            <Sparkles className="w-4 h-4 text-[#3b82f6]" />
            <h3 className="text-sm font-bold text-white">ML Model Sensitivity &amp; Thresholds</h3>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between text-xs font-bold text-white">
              <span>High Churn Risk Threshold Cutoff</span>
              <span className="text-[#3b82f6] font-black">{modelThreshold}% Churn Probability</span>
            </div>
            <input
              type="range"
              min="50"
              max="90"
              value={modelThreshold}
              onChange={(e) => setModelThreshold(Number(e.target.value))}
              className="w-full accent-[#3b82f6] cursor-pointer"
            />
            <p className="text-[11px] text-[#8e8d8a]">
              Accounts with churn probability exceeding {modelThreshold}% are immediately prioritized in the Executive Dashboard, Customer Directory, and multi-channel outreach campaigns.
            </p>
          </div>

          {/* Gemini Flash API Status */}
          <div className="p-4 rounded-2xl bg-[#141414] border border-[#282828] text-xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                Gemini 2.5 Flash API Key Integration Active
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30">
                Connected
              </span>
            </div>
            <p className="text-[11px] text-[#8e8d8a]">
              All AI retention email drafting, WhatsApp campaign generation, and Copilot queries execute server-side via secured backend routes.
            </p>
          </div>

          <div className="flex items-center justify-between pt-1 text-xs">
            <div>
              <p className="font-bold text-white">Auto-Draft Retention Playbooks</p>
              <p className="text-[11px] text-[#8e8d8a]">Automatically formulate SHAP-tailored intervention playbooks when opening high-risk accounts.</p>
            </div>
            <input
              type="checkbox"
              checked={autoEmailOutreach}
              onChange={(e) => setAutoEmailOutreach(e.target.checked)}
              className="w-4 h-4 accent-[#3b82f6] rounded cursor-pointer"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
