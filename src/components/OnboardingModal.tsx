import React, { useState } from 'react';
import { Sparkles, Target, Building, Database, ArrowRight, CheckCircle2, Shield, Zap } from 'lucide-react';
import { UserProfile } from '../types';

interface OnboardingModalProps {
  isOpen: boolean;
  user: UserProfile;
  onComplete: (updatedProfile: Partial<UserProfile>, chosenDataSource: string) => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({
  isOpen,
  user,
  onComplete
}) => {
  const [step, setStep] = useState<number>(1);
  const [selectedGoal, setSelectedGoal] = useState<string>('Reduce customer churn & protect MRR');
  const [selectedSize, setSelectedSize] = useState<'Startup' | 'Small Business' | 'Mid-Market' | 'Enterprise'>('Mid-Market');
  const [selectedDataSource, setSelectedDataSource] = useState<string>('demo');

  if (!isOpen) return null;

  const goals = [
    { id: 'churn', title: 'Reduce customer churn & protect MRR', desc: 'Predict exits 30-90 days early and deploy targeted retention offers.' },
    { id: 'high-risk', title: 'Identify high-risk enterprise accounts', desc: 'Prioritize CSM outreach for top-tier revenue contributors.' },
    { id: 'campaigns', title: 'Automate AI multi-channel campaigns', desc: 'Generate high-converting email, SMS, and WhatsApp retention sequences.' },
    { id: 'explainability', title: 'Understand root cause churn drivers', desc: 'Analyze SHAP feature attributions across contract, billing, and support.' }
  ];

  const businessSizes: Array<'Startup' | 'Small Business' | 'Mid-Market' | 'Enterprise'> = [
    'Startup',
    'Small Business',
    'Mid-Market',
    'Enterprise'
  ];

  const dataSources = [
    { id: 'demo', title: 'Explore with Demo Dataset', desc: 'Instant access to 5,240 pre-calculated Telco customer records with SHAP ground truth.', recommended: true },
    { id: 'json', title: 'Upload Custom JSON File', desc: 'Import your own customer array with instant ML probability scoring.' },
    { id: 'csv', title: 'Upload Custom CSV Dataset', desc: 'Import standard Telco or SaaS tabular customer exports.' }
  ];

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      onComplete(
        {
          goal: selectedGoal,
          businessSize: selectedSize
        },
        selectedDataSource
      );
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-xl bg-[#1c1b1b] border border-[#2e2e2e] rounded-3xl shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-[#262626] bg-[#222121]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#0052cc] to-[#3b82f6] flex items-center justify-center text-white shadow-md shadow-blue-500/20">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base font-black text-white">RetainAI Onboarding</h3>
                <p className="text-[11px] text-[#8e8d8a]">Personalizing your churn intelligence workspace</p>
              </div>
            </div>

            <div className="flex items-center gap-1 text-xs font-bold text-[#8e8d8a]">
              <span>Step {step} of 3</span>
            </div>
          </div>

          {/* Stepper bar */}
          <div className="w-full h-1.5 bg-[#2a2a2a] rounded-full mt-4 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#0052cc] to-[#3b82f6] transition-all duration-300"
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5">
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <h4 className="text-lg font-black text-white flex items-center gap-2">
                  <Target className="w-5 h-5 text-[#3b82f6]" />
                  <span>What is your primary retention goal?</span>
                </h4>
                <p className="text-xs text-[#8e8d8a] mt-1">
                  We'll customize your AI recommendations and default dashboard views based on your answer.
                </p>
              </div>

              <div className="space-y-2.5">
                {goals.map((g) => (
                  <div
                    key={g.id}
                    onClick={() => setSelectedGoal(g.title)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                      selectedGoal === g.title
                        ? 'bg-[#1e293b] border-[#3b82f6] shadow-md shadow-blue-500/10'
                        : 'bg-[#181818] border-[#292929] hover:border-[#383838]'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-xs font-bold text-white">{g.title}</p>
                        <p className="text-[11px] text-[#8e8d8a] mt-0.5">{g.desc}</p>
                      </div>
                      <div className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 mt-0.5 ${
                        selectedGoal === g.title ? 'border-[#3b82f6] bg-[#3b82f6]' : 'border-[#444]'
                      }`}>
                        {selectedGoal === g.title && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div>
                <h4 className="text-lg font-black text-white flex items-center gap-2">
                  <Building className="w-5 h-5 text-[#3b82f6]" />
                  <span>Select your organization scale</span>
                </h4>
                <p className="text-xs text-[#8e8d8a] mt-1">
                  Helps calibrate ML risk threshold sensitivities and financial exposure metrics.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {businessSizes.map((size) => (
                  <div
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`p-4 rounded-2xl border text-center transition-all cursor-pointer ${
                      selectedSize === size
                        ? 'bg-[#1e293b] border-[#3b82f6] shadow-md shadow-blue-500/10'
                        : 'bg-[#181818] border-[#292929] hover:border-[#383838]'
                    }`}
                  >
                    <p className="text-sm font-extrabold text-white">{size}</p>
                    <p className="text-[10px] text-[#8e8d8a] mt-1">
                      {size === 'Startup' && '< 1,000 Accounts'}
                      {size === 'Small Business' && '1,000 - 5,000 Accounts'}
                      {size === 'Mid-Market' && '5,000 - 25,000 Accounts'}
                      {size === 'Enterprise' && '25,000+ Accounts'}
                    </p>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-2xl bg-[#181818] border border-[#292929] space-y-1">
                <p className="text-xs font-bold text-white">Selected Industry: {user.industry || 'SaaS'}</p>
                <p className="text-[11px] text-[#8e8d8a]">Industry-specific churn factors (billing cycles, contract terms) will be automatically weighted.</p>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div>
                <h4 className="text-lg font-black text-white flex items-center gap-2">
                  <Database className="w-5 h-5 text-[#3b82f6]" />
                  <span>Choose initial data source</span>
                </h4>
                <p className="text-xs text-[#8e8d8a] mt-1">
                  You can upload or switch datasets anytime from the top bar.
                </p>
              </div>

              <div className="space-y-2.5">
                {dataSources.map((ds) => (
                  <div
                    key={ds.id}
                    onClick={() => setSelectedDataSource(ds.id)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer relative ${
                      selectedDataSource === ds.id
                        ? 'bg-[#1e293b] border-[#3b82f6] shadow-md shadow-blue-500/10'
                        : 'bg-[#181818] border-[#292929] hover:border-[#383838]'
                    }`}
                  >
                    {ds.recommended && (
                      <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-extrabold border border-emerald-500/30">
                        Recommended for demo
                      </span>
                    )}
                    <div className="pr-20">
                      <p className="text-xs font-bold text-white">{ds.title}</p>
                      <p className="text-[11px] text-[#8e8d8a] mt-0.5">{ds.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-3.5 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center gap-3">
                <Shield className="w-5 h-5 text-[#3b82f6] shrink-0" />
                <p className="text-xs font-bold text-white">
                  "Let's protect your customers and secure recurring revenue."
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-[#262626] bg-[#222121] flex items-center justify-between">
          {step > 1 ? (
            <button
              onClick={() => setStep(step - 1)}
              className="px-4 py-2 rounded-xl text-xs font-bold text-[#8e8d8a] hover:text-white transition-colors cursor-pointer"
            >
              Back
            </button>
          ) : <div />}

          <button
            onClick={handleNext}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#0052cc] to-[#3b82f6] hover:brightness-110 text-white text-xs font-extrabold shadow-lg shadow-blue-500/20 transition-all cursor-pointer"
          >
            <span>{step === 3 ? "Let's Protect Your Customers" : 'Continue'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
