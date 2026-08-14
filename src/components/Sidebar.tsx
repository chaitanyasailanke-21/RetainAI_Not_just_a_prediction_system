import React from 'react';
import { ActiveTab, UserProfile } from '../types';
import {
  LayoutDashboard,
  Users,
  BrainCircuit,
  Sparkles,
  Zap,
  HelpCircle,
  LogOut,
  Upload,
  Globe,
  Bell,
  Settings,
  ShieldCheck,
  ChevronRight,
  Layers,
  FileText,
  Bot,
  Send,
  Database
} from 'lucide-react';

interface SidebarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  onOpenUpload: () => void;
  onOpenAuth: () => void;
  userLoggedIn: boolean;
  onLogout: () => void;
  highRiskCount: number;
  onOpenCopilot: () => void;
  userProfile?: UserProfile;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  onOpenUpload,
  onOpenAuth,
  userLoggedIn,
  onLogout,
  highRiskCount,
  onOpenCopilot,
  userProfile,
}) => {
  const navItems = [
    { id: 'dashboard' as ActiveTab, label: 'Executive Dashboard', icon: LayoutDashboard },
    { id: 'upload-dataset' as ActiveTab, label: 'Dataset Ingestion & Upload', icon: Upload, highlight: true },
    { id: 'customers' as ActiveTab, label: 'Customer Directory', icon: Users, badge: highRiskCount > 0 ? `${highRiskCount} Risk` : undefined },
    { id: 'risk-matrix' as ActiveTab, label: 'Portfolio Risk Matrix', icon: Layers },
    { id: 'recommendations' as ActiveTab, label: 'AI Retention Actions', icon: Sparkles },
    { id: 'campaigns' as ActiveTab, label: 'AI Campaign Generator', icon: Send },
    { id: 'predictions' as ActiveTab, label: 'What-If ML Prediction', icon: Zap },
    { id: 'explainability' as ActiveTab, label: 'Explainable AI (SHAP)', icon: BrainCircuit },
    { id: 'reports' as ActiveTab, label: 'Executive Reports', icon: FileText },
    { id: 'notifications' as ActiveTab, label: 'Alerts & Activity', icon: Bell, badge: '3' },
    { id: 'settings' as ActiveTab, label: 'Settings', icon: Settings },
  ];

  const initials = userProfile?.name
    ? userProfile.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : 'AJ';

  return (
    <aside className="w-64 bg-[#181818] border-r border-[#262626] flex flex-col justify-between shrink-0 select-none z-20 h-screen sticky top-0">
      <div className="overflow-y-auto flex-1">
        {/* Logo / Brand Header */}
        <div className="p-5 border-b border-[#262626] flex items-center justify-between">
          <div 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => setActiveTab('landing')}
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#0052cc] to-[#3b82f6] flex items-center justify-center text-white shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
              <BrainCircuit className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="font-extrabold text-base text-white tracking-tight flex items-center gap-1">
                Retain<span className="text-[#3b82f6]">AI</span>
              </div>
              <p className="text-[9px] text-[#8e8d8a] font-bold uppercase tracking-wider">by Binary Bois</p>
            </div>
          </div>

          <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#1e2a3b] border border-[#2d4366] text-[#60a5fa] text-[10px] font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#3b82f6] animate-pulse"></span>
            AI Active
          </div>
        </div>

        {/* Navigation Items */}
        <div className="p-3 space-y-1">
          <p className="px-3 py-1.5 text-[10px] font-black tracking-wider text-[#777] uppercase">Platform Modules</p>
          
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all duration-150 cursor-pointer ${
                  isActive
                    ? 'bg-[#262626] text-white border border-[#383838] shadow-sm'
                    : 'text-[#8e8d8a] hover:text-white hover:bg-[#202020]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#3b82f6]' : 'text-[#666]'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className={`px-2 py-0.5 text-[10px] rounded-full font-bold ${
                    item.badge.includes('Risk')
                      ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                      : 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                  }`}>
                    {item.badge}
                  </span>
                )}
                {item.highlight && !item.badge && (
                  <span className="w-2 h-2 rounded-full bg-[#3b82f6] shadow-[0_0_8px_#3b82f6]"></span>
                )}
              </button>
            );
          })}

          <div className="pt-2">
            <button
              onClick={() => setActiveTab('landing')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'landing'
                  ? 'bg-[#262626] text-white border border-[#383838]'
                  : 'text-[#8e8d8a] hover:text-white hover:bg-[#202020]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Globe className="w-4 h-4 text-[#666]" />
                <span>Product Landing Page</span>
              </div>
              <ChevronRight className="w-3.5 h-3.5 text-[#555]" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="p-3 border-t border-[#262626] space-y-2 shrink-0 bg-[#161616]">
        {/* RetainAI Copilot Trigger */}
        <button
          onClick={onOpenCopilot}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-gradient-to-r from-[#1e293b] to-[#1e1b4b] hover:border-purple-500 text-white text-xs font-bold border border-[#334155] shadow-sm transition-all cursor-pointer group"
        >
          <Bot className="w-4 h-4 text-purple-400 group-hover:scale-110 transition-transform" />
          <span>Ask RetainAI Copilot</span>
        </button>

        {/* User Account / Auth Section */}
        <div className="p-2 rounded-xl bg-[#202020] border border-[#2b2b2b] flex items-center justify-between">
          <div className="flex items-center gap-2 overflow-hidden">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white text-[11px] font-bold shrink-0 shadow-sm">
              {initials}
            </div>
            <div className="truncate">
              <p className="text-xs font-bold text-white truncate">{userProfile?.name || 'Alex Johnson'}</p>
              <p className="text-[10px] text-[#8e8d8a] truncate">ID: {userProfile?.userId || 'USR-89241'}</p>
            </div>
          </div>

          <button
            onClick={onLogout}
            title="Log Out"
            className="p-1 rounded-lg text-[#8e8d8a] hover:text-rose-400 hover:bg-[#2a2a2a] transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
};

