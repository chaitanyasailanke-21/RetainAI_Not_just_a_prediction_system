import React from 'react';
import { ActiveTab } from '../types';
import {
  Sparkles,
  AlertTriangle,
  Play,
  User,
  LineChart,
  Brain,
  Zap,
  Layers,
  Infinity,
  Globe,
  Share2,
  Check
} from 'lucide-react';

interface LandingPageProps {
  setActiveTab: (tab: ActiveTab) => void;
  onOpenUpload?: () => void;
  onOpenAuth?: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  setActiveTab,
  onOpenUpload,
  onOpenAuth,
}) => {
  return (
    <div className="min-h-screen bg-[#0a0b0d] text-[#e5e7eb] font-sans flex flex-col justify-between selection:bg-blue-600 selection:text-white">
      {/* Top Navigation Bar */}
      <header className="w-full border-b border-[#181a20] bg-[#0a0b0d]/90 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Left Brand Logo */}
          <div
            onClick={() => setActiveTab('dashboard')}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-8 h-8 rounded-lg bg-[#141b2d] border border-[#25324d] flex items-center justify-center text-[#3b82f6] shadow-sm group-hover:border-[#3b82f6] transition-colors">
              <span className="font-black text-sm tracking-tight text-blue-400">R</span>
            </div>
            <span className="font-bold text-base text-white tracking-tight">RetainAI</span>
          </div>

          {/* Center Nav Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm">
            <button
              onClick={() => setActiveTab('dashboard')}
              className="text-white font-medium border-b-2 border-white pb-0.5 cursor-pointer"
            >
              Platform
            </button>
            <button
              onClick={() => setActiveTab('risk-matrix')}
              className="text-[#9ca3af] hover:text-white font-medium transition-colors cursor-pointer"
            >
              Solutions
            </button>
            <button
              onClick={() => setActiveTab('explainability')}
              className="text-[#9ca3af] hover:text-white font-medium transition-colors cursor-pointer"
            >
              Intelligence
            </button>
            <button
              onClick={() => setActiveTab('dashboard')}
              className="text-[#9ca3af] hover:text-white font-medium transition-colors cursor-pointer"
            >
              Pricing
            </button>
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setActiveTab('login')}
              className="text-sm font-medium text-[#d1d5db] hover:text-white transition-colors cursor-pointer px-2 py-1"
            >
              Log In
            </button>
            <button
              onClick={() => setActiveTab('signup')}
              className="bg-[#2563eb] hover:bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-lg shadow-sm shadow-blue-600/30 transition-all cursor-pointer"
            >
              Get Started
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center pt-16 pb-12 px-6 text-center">
        {/* Badge Pill */}
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#111726] border border-[#1e293b] text-[11px] font-semibold text-[#93c5fd] tracking-wide mb-8 shadow-inner">
          <Sparkles className="w-3 h-3 text-[#60a5fa]" />
          <span>NEW: AI-DRIVEN INSIGHTS</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-[1.1] max-w-3xl mx-auto">
          Predict churn.<br />
          Understand why.{' '}
          <span className="bg-gradient-to-r from-[#60a5fa] via-[#38bdf8] to-[#2dd4bf] bg-clip-text text-transparent">
            Retain customers.
          </span>
        </h1>

        {/* Hero Subtitle */}
        <p className="text-sm sm:text-base text-[#9ca3af] max-w-xl mx-auto mt-5 mb-8 leading-relaxed font-normal">
          The AI-powered customer intelligence platform that turns churn signals into retention growth. Command your customer lifecycle with precision.
        </p>

        {/* Hero CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-16 w-full max-w-md">
          <button
            onClick={() => setActiveTab('signup')}
            className="w-full sm:w-auto px-6 py-2.5 rounded-lg bg-[#2563eb] hover:bg-blue-600 text-white text-sm font-semibold shadow-md shadow-blue-600/25 transition-all cursor-pointer"
          >
            Create Account &amp; Ingest Data
          </button>
          <button
            onClick={() => setActiveTab('login')}
            className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-[#131417] hover:bg-[#1c1e24] border border-[#27272a] text-[#e4e4e7] text-sm font-medium flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <User className="w-3.5 h-3.5 text-[#3b82f6]" />
            <span>Sign In to Workspace</span>
          </button>
        </div>

        {/* Hero Preview Window Mockup */}
        <div className="w-full max-w-3xl mx-auto">
          <div className="rounded-2xl bg-[#101216] border border-[#22252e] p-4 sm:p-5 shadow-2xl shadow-blue-950/20 text-left">
            {/* Window Top Controls */}
            <div className="flex items-center gap-1.5 mb-4">
              <span className="w-2.5 h-2.5 rounded-full bg-[#3f3f46]"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#3f3f46]"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#3f3f46]"></span>
            </div>

            {/* Dashboard Cards Grid Inside Preview */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5">
              {/* Left Column: Churn Risk Alert & Recent Activity */}
              <div className="md:col-span-5 space-y-3.5">
                {/* Churn Risk Alert Card */}
                <div className="p-4 rounded-xl bg-[#16181f] border border-[#232631]">
                  <p className="text-[10px] font-bold text-[#71717a] uppercase tracking-wider">
                    Churn Risk Alert
                  </p>
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className="text-2xl font-bold text-[#f87171]">High</span>
                    <AlertTriangle className="w-5 h-5 text-[#f87171]" />
                  </div>
                  <p className="text-xs text-[#a1a1aa] mt-1 font-normal">
                    3 key accounts showing signals.
                  </p>
                </div>

                {/* Recent Activity Card */}
                <div className="p-4 rounded-xl bg-[#16181f] border border-[#232631]">
                  <p className="text-[10px] font-bold text-[#71717a] uppercase tracking-wider mb-3">
                    Recent Activity
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-6 h-6 rounded-full bg-[#242735] flex items-center justify-center text-[#71717a] shrink-0">
                        <User className="w-3.5 h-3.5" />
                      </div>
                      <div className="space-y-1.5 flex-1">
                        <div className="w-3/4 h-2 bg-[#2d3142] rounded-full"></div>
                        <div className="w-1/2 h-1.5 bg-[#202330] rounded-full"></div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <div className="w-6 h-6 rounded-full bg-[#242735] flex items-center justify-center text-[#71717a] shrink-0">
                        <User className="w-3.5 h-3.5" />
                      </div>
                      <div className="space-y-1.5 flex-1">
                        <div className="w-4/5 h-2 bg-[#2d3142] rounded-full"></div>
                        <div className="w-2/5 h-1.5 bg-[#202330] rounded-full"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: AI Retention Forecast Chart */}
              <div className="md:col-span-7 p-4 rounded-xl bg-[#16181f] border border-[#232631] relative overflow-hidden flex flex-col justify-between">
                {/* Top Accent Gradient Border */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#3b82f6] via-[#2dd4bf] to-[#60a5fa]"></div>

                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <Sparkles className="w-3 h-3 text-[#60a5fa]" />
                      <span className="text-[10px] font-bold text-[#71717a] uppercase tracking-wider">
                        AI Retention Forecast
                      </span>
                    </div>
                    <span className="px-1.5 py-0.5 rounded bg-[#064e3b]/60 text-[#34d399] border border-[#059669]/40 text-[10px] font-bold">
                      +2.1%
                    </span>
                  </div>

                  <p className="text-2xl font-black text-white mt-1">94.2%</p>
                </div>

                {/* Glowing Wave Chart Graphic */}
                <div className="relative mt-3 h-32 w-full rounded-lg bg-[#0f1117] border border-[#1e222e] overflow-hidden flex items-end">
                  {/* Subtle Grid Lines */}
                  <div className="absolute inset-0 grid grid-cols-6 grid-rows-3 opacity-20 pointer-events-none">
                    <div className="border-r border-b border-blue-400/30"></div>
                    <div className="border-r border-b border-blue-400/30"></div>
                    <div className="border-r border-b border-blue-400/30"></div>
                    <div className="border-r border-b border-blue-400/30"></div>
                    <div className="border-r border-b border-blue-400/30"></div>
                    <div className="border-b border-blue-400/30"></div>
                    <div className="border-r border-b border-blue-400/30"></div>
                    <div className="border-r border-b border-blue-400/30"></div>
                    <div className="border-r border-b border-blue-400/30"></div>
                    <div className="border-r border-b border-blue-400/30"></div>
                    <div className="border-r border-b border-blue-400/30"></div>
                    <div className="border-b border-blue-400/30"></div>
                  </div>

                  {/* SVG Glowing Path */}
                  <svg className="w-full h-full" viewBox="0 0 300 120" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="chartGlow" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.0" />
                      </linearGradient>
                      <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur stdDeviation="3" result="blur" />
                        <feMerge>
                          <feMergeNode in="blur" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                    </defs>
                    {/* Fill Area */}
                    <path
                      d="M 0 100 Q 50 95 100 85 T 180 65 T 240 35 L 300 15 L 300 120 L 0 120 Z"
                      fill="url(#chartGlow)"
                    />
                    {/* Glowing Stroke Line */}
                    <path
                      d="M 0 100 Q 50 95 100 85 T 180 65 T 240 35 L 300 15"
                      fill="none"
                      stroke="#38bdf8"
                      strokeWidth="3.5"
                      filter="url(#glow)"
                    />
                    <path
                      d="M 0 100 Q 50 95 100 85 T 180 65 T 240 35 L 300 15"
                      fill="none"
                      stroke="#ffffff"
                      strokeWidth="1.5"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Social Proof Section */}
      <section className="w-full border-t border-[#181a20] pt-12 pb-16 px-6">
        <p className="text-[11px] font-bold text-[#71717a] uppercase tracking-widest text-center mb-8">
          Trusted by data-driven teams at Binary Bois and beyond
        </p>

        <div className="flex flex-wrap items-center justify-center gap-10 sm:gap-16 text-[#8e95a5] font-semibold text-sm">
          <div className="flex items-center gap-2 hover:text-white transition-colors cursor-default">
            <span className="text-base text-[#60a5fa]">&bull;</span>
            <span>Acme Corp</span>
          </div>

          <div className="flex items-center gap-2 hover:text-white transition-colors cursor-default">
            <Infinity className="w-4 h-4 text-[#8e95a5]" />
            <span>Initech</span>
          </div>

          <div className="flex items-center gap-2 hover:text-white transition-colors cursor-default">
            <Globe className="w-4 h-4 text-[#8e95a5]" />
            <span>Globex</span>
          </div>

          <div className="flex items-center gap-2 hover:text-white transition-colors cursor-default">
            <Share2 className="w-4 h-4 text-[#8e95a5]" />
            <span>Soylent</span>
          </div>
        </div>
      </section>

      {/* Intelligence That Drives Action Section */}
      <section className="w-full pb-20 px-6">
        <div className="max-w-5xl mx-auto text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Intelligence that drives action.
          </h2>
          <p className="text-xs sm:text-sm text-[#9ca3af] max-w-xl mx-auto mt-3">
            Stop guessing. Start retaining. Our platform decodes complex behavior patterns into clear next steps.
          </p>
        </div>

        {/* 3 Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {/* Card 1 */}
          <div
            onClick={() => setActiveTab('predictions')}
            className="p-6 rounded-2xl bg-[#111317] border border-[#20232b] hover:border-[#3b82f6]/40 transition-all text-left group cursor-pointer"
          >
            <div className="w-9 h-9 rounded-lg bg-[#1c1f28] text-[#93c5fd] flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
              <LineChart className="w-4 h-4" />
            </div>
            <h3 className="text-base font-bold text-white mb-2">AI Churn Prediction</h3>
            <p className="text-xs text-[#9ca3af] leading-relaxed">
              Deep learning algorithms analyze thousands of customer touchpoints to identify risk before it turns into revenue loss.
            </p>
          </div>

          {/* Card 2 (Highlighted with green/cyan glow) */}
          <div
            onClick={() => setActiveTab('explainability')}
            className="p-6 rounded-2xl bg-[#111317] border border-[#20232b] relative text-left group cursor-pointer overflow-hidden ring-1 ring-emerald-500/20 hover:ring-emerald-500/50 transition-all"
          >
            {/* Top Glowing Edge */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-400 to-transparent"></div>

            <div className="w-9 h-9 rounded-lg bg-[#132822] text-[#34d399] flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
              <Brain className="w-4 h-4" />
            </div>
            <h3 className="text-base font-bold text-white mb-2 flex items-center gap-1.5">
              <span>Explainable AI</span>
              <Sparkles className="w-3.5 h-3.5 text-[#34d399]" />
            </h3>
            <p className="text-xs text-[#9ca3af] leading-relaxed">
              Never trust a black box. Get clear, plain-language explanations of exactly *why* a customer is flagged as high-risk.
            </p>
          </div>

          {/* Card 3 */}
          <div
            onClick={() => setActiveTab('campaigns')}
            className="p-6 rounded-2xl bg-[#111317] border border-[#20232b] hover:border-[#3b82f6]/40 transition-all text-left group cursor-pointer"
          >
            <div className="w-9 h-9 rounded-lg bg-[#1c1f28] text-[#c084fc] flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
              <Zap className="w-4 h-4" />
            </div>
            <h3 className="text-base font-bold text-white mb-2">Actionable Recs</h3>
            <p className="text-xs text-[#9ca3af] leading-relaxed">
              Automated retention playbooks. Receive tailored strategies and trigger workflows instantly based on specific risk factors.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full border-t border-[#181a20] py-8 px-6 bg-[#0a0b0d]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between text-xs text-[#71717a] gap-4">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-1 sm:gap-4">
            <span className="font-bold text-sm text-white">RetainAI</span>
            <span className="text-[#71717a]">&copy; 2024 RetainAI by Binary Bois. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-6 text-[#9ca3af]">
            <a href="#privacy" onClick={(e) => e.preventDefault()} className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#terms" onClick={(e) => e.preventDefault()} className="hover:text-white transition-colors">
              Terms of Service
            </a>
            <a href="#security" onClick={(e) => e.preventDefault()} className="hover:text-white transition-colors">
              Security
            </a>
            <a href="#contact" onClick={(e) => e.preventDefault()} className="hover:text-white transition-colors">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

