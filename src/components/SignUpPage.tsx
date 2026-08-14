import React, { useState } from 'react';
import { ActiveTab, UserProfile } from '../types';
import {
  BrainCircuit,
  Sparkles,
  Lock,
  Mail,
  User,
  Building2,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  ShieldCheck,
  Zap,
  Globe,
  LineChart,
  Brain,
  ChevronLeft,
  AlertCircle
} from 'lucide-react';
import { registerWithEmail, loginWithEmail, loginWithGithub, loginWithGoogle } from '../utils/firebase';
import { FlashyBinaryBoisBanner } from './FlashyBinaryBoisBanner';

interface SignUpPageProps {
  initialMode?: 'signup' | 'login';
  setActiveTab: (tab: ActiveTab) => void;
  onLoginSuccess: (user?: Partial<UserProfile>) => void;
}

export const SignUpPage: React.FC<SignUpPageProps> = ({
  initialMode = 'signup',
  setActiveTab,
  onLoginSuccess,
}) => {
  const [isSignUp, setIsSignUp] = useState<boolean>(initialMode === 'signup');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [company, setCompany] = useState('');
  const [industry, setIndustry] = useState<'SaaS' | 'Telecom' | 'E-commerce' | 'Subscription' | 'Other'>('SaaS');
  const [agreedToTerms, setAgreedToTerms] = useState<boolean>(true);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [showBinaryBoisBanner, setShowBinaryBoisBanner] = useState<boolean>(false);
  const [bannerActionText, setBannerActionText] = useState<string>('Authenticating with Firebase...');

  const triggerBinaryBoisAnimation = (actionText: string) => {
    setBannerActionText(actionText);
    setShowBinaryBoisBanner(true);
    // Automatically fades away after 2.5 seconds
    setTimeout(() => {
      setShowBinaryBoisBanner(false);
    }, 2400);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setIsLoading(true);

    // Flashy "By Binary Bois" text animation on login / sign-in click
    triggerBinaryBoisAnimation(isSignUp ? 'By Binary Bois — Registering Account...' : 'By Binary Bois — Verifying Credentials...');

    try {
      if (isSignUp) {
        if (password.length < 6) {
          throw new Error('Password must be at least 6 characters long.');
        }

        const registeredData = await registerWithEmail(
          email.trim(),
          password,
          fullName.trim() || email.split('@')[0],
          company.trim() || 'TechCorp Enterprise',
          industry
        );

        setTimeout(() => {
          setIsLoading(false);
          onLoginSuccess({
            userId: registeredData.uid,
            name: registeredData.fullName,
            email: registeredData.email,
            company: registeredData.companyName,
            role: 'Admin',
            industry: registeredData.industry as any,
          });
          setActiveTab('dashboard');
        }, 1000);
      } else {
        // Enforce that only actually registered accounts can login
        const loggedInData = await loginWithEmail(email.trim(), password);

        setTimeout(() => {
          setIsLoading(false);
          onLoginSuccess({
            userId: loggedInData.uid,
            name: loggedInData.fullName,
            email: loggedInData.email,
            company: loggedInData.companyName,
            role: 'Admin',
            industry: loggedInData.industry as any,
          });
          setActiveTab('dashboard');
        }, 1000);
      }
    } catch (err: any) {
      setIsLoading(false);
      let msg = err.message || 'Authentication failed. Please check your credentials.';
      if (err.code === 'auth/user-not-found' || err.code === 'auth/invalid-credential' || err.code === 'auth/wrong-password') {
        msg = 'No registered account found with these credentials. Please create an account first.';
      } else if (err.code === 'auth/email-already-in-use') {
        msg = 'An account with this email already exists. Please switch to Sign In.';
      } else if (err.code === 'auth/invalid-email') {
        msg = 'Please enter a valid email address.';
      } else if (err.code === 'auth/weak-password') {
        msg = 'Password is too weak. Please use at least 6 characters.';
      }
      setErrorMessage(msg);
    }
  };

  const handleOAuthLogin = async (provider: 'Google' | 'GitHub') => {
    setErrorMessage(null);
    setIsLoading(true);

    triggerBinaryBoisAnimation(`By Binary Bois — Connecting to ${provider}...`);

    try {
      const userData = provider === 'GitHub' ? await loginWithGithub() : await loginWithGoogle();

      setTimeout(() => {
        setIsLoading(false);
        onLoginSuccess({
          userId: userData.uid,
          name: userData.fullName,
          email: userData.email,
          company: userData.companyName,
          role: 'Admin',
          industry: (userData.industry as any) || 'SaaS',
        });
        setActiveTab('dashboard');
      }, 1000);
    } catch (err: any) {
      setIsLoading(false);
      if (err.code === 'auth/popup-closed-by-user') {
        setErrorMessage('Authentication popup closed before completing login.');
      } else if (err.code === 'auth/cancelled-popup-request') {
        setErrorMessage('Authentication request was cancelled.');
      } else {
        setErrorMessage(err.message || `Failed to authenticate with ${provider}.`);
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0b0d] text-[#e5e7eb] flex flex-col justify-between selection:bg-blue-600 selection:text-white relative">
      {/* Flashy By Binary Bois Fading Banner */}
      <FlashyBinaryBoisBanner isVisible={showBinaryBoisBanner} actionText={bannerActionText} />

      {/* Top Simple Header */}
      <header className="w-full border-b border-[#181a20] bg-[#0a0b0d]/90 backdrop-blur-md px-6 h-16 flex items-center justify-between sticky top-0 z-50">
        <div
          onClick={() => setActiveTab('landing')}
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <div className="w-8 h-8 rounded-lg bg-[#141b2d] border border-[#25324d] flex items-center justify-center text-[#3b82f6] shadow-sm group-hover:border-[#3b82f6] transition-colors">
            <span className="font-black text-sm tracking-tight text-blue-400">R</span>
          </div>
          <span className="font-bold text-base text-white tracking-tight">RetainAI</span>
          <span className="hidden sm:inline-block px-2 py-0.5 rounded-full bg-[#1e1b4b] border border-[#3b82f6]/30 text-[10px] font-extrabold text-[#93c5fd]">
            By Binary Bois
          </span>
        </div>

        <button
          onClick={() => setActiveTab('landing')}
          className="flex items-center gap-1.5 text-xs text-[#9ca3af] hover:text-white transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>
      </header>

      {/* Main Dual-Column Content */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12">
        <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Brand Pitch & Live Benchmark Box */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#111726] border border-[#1e293b] text-[11px] font-semibold text-[#93c5fd]">
              <Sparkles className="w-3.5 h-3.5 text-[#60a5fa]" />
              <span>BY BINARY BOIS &bull; ENTERPRISE RETENTION</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight leading-tight">
              Command your customer lifecycle with{' '}
              <span className="bg-gradient-to-r from-[#60a5fa] via-[#38bdf8] to-[#2dd4bf] bg-clip-text text-transparent">
                predictive precision.
              </span>
            </h1>

            <p className="text-sm text-[#9ca3af] leading-relaxed">
              Join leading data and customer success teams using Firebase-secured authentication, XGBoost algorithms, and SHAP explainable models to protect revenue before churn happens.
            </p>

            {/* Feature Checkpoints */}
            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-blue-500/10 text-[#3b82f6] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">Firebase Verified Identity Gate</p>
                  <p className="text-[11px] text-[#71717a]">Only verified and registered users can authenticate and access private retention workspaces.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">GitHub &amp; Google OAuth Integration</p>
                  <p className="text-[11px] text-[#71717a]">Fast developer and enterprise sign-in backed by Firebase OAuth providers.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-purple-500/10 text-purple-400 flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">SHAP Attribution Waterfall</p>
                  <p className="text-[11px] text-[#71717a]">Instant plain-language explanations for why each customer is at risk.</p>
                </div>
              </div>
            </div>

            {/* Workspace Access Note */}
            <div className="p-4 rounded-2xl bg-[#111317] border border-[#20232b] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-[#3b82f6] flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">Secure Firebase Cloud Storage</p>
                  <p className="text-[11px] text-[#71717a]">Registered users directory synchronized with Cloud Firestore</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Sign Up / Sign In Form Card */}
          <div className="lg:col-span-6">
            <div className="p-7 sm:p-8 rounded-3xl bg-[#101216] border border-[#22252e] shadow-2xl shadow-black/60 relative overflow-hidden">
              
              {/* Subtle top edge gradient */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-500 via-sky-400 to-teal-400"></div>

              {/* Mode Toggle Tabs */}
              <div className="flex items-center p-1 rounded-xl bg-[#171922] border border-[#232634] mb-6">
                <button
                  type="button"
                  onClick={() => {
                    setIsSignUp(true);
                    setErrorMessage(null);
                  }}
                  className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                    isSignUp
                      ? 'bg-[#2563eb] text-white shadow-sm'
                      : 'text-[#9ca3af] hover:text-white'
                  }`}
                >
                  Create Account
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsSignUp(false);
                    setErrorMessage(null);
                  }}
                  className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                    !isSignUp
                      ? 'bg-[#2563eb] text-white shadow-sm'
                      : 'text-[#9ca3af] hover:text-white'
                  }`}
                >
                  Sign In
                </button>
              </div>

              {/* Header Title */}
              <div className="mb-5 text-left">
                <h2 className="text-xl font-black text-white">
                  {isSignUp ? 'Create your RetainAI Account' : 'Welcome back to RetainAI'}
                </h2>
                <p className="text-xs text-[#9ca3af] mt-1">
                  {isSignUp
                    ? 'Register your official account to access executive risk modeling.'
                    : 'Only registered users with valid credentials can access the portal.'}
                </p>
              </div>

              {/* Error Message Display */}
              {errorMessage && (
                <div className="mb-4 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <span className="font-semibold">{errorMessage}</span>
                </div>
              )}

              {/* OAuth Buttons */}
              <div className="grid grid-cols-2 gap-2.5 mb-5">
                <button
                  type="button"
                  disabled={isLoading}
                  onClick={() => handleOAuthLogin('Google')}
                  className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#161820] hover:bg-[#1f222d] disabled:opacity-50 border border-[#252834] text-xs font-semibold text-white transition-all cursor-pointer"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path
                      fill="#EA4335"
                      d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.4 1 3.5 3.6 1.6 7.4l3.7 2.9C6.2 7.4 8.9 5 12 5z"
                    />
                    <path
                      fill="#4285F4"
                      d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.6h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.9z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.3 14.7c-.2-.7-.4-1.5-.4-2.7 0-1.2.2-2 .4-2.7L1.6 6.4C.6 8.3 0 10.5 0 12s.6 3.7 1.6 5.6l3.7-2.9z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3.1 0-5.8-2.4-6.7-5.3L1.6 15.9C3.5 19.7 7.4 23 12 23z"
                    />
                  </svg>
                  <span>Google</span>
                </button>

                <button
                  type="button"
                  disabled={isLoading}
                  onClick={() => handleOAuthLogin('GitHub')}
                  className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#161820] hover:bg-[#1f222d] disabled:opacity-50 border border-[#252834] text-xs font-semibold text-white transition-all cursor-pointer"
                >
                  <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                  <span>GitHub</span>
                </button>
              </div>

              {/* Divider */}
              <div className="flex items-center my-4">
                <div className="flex-1 border-t border-[#222530]"></div>
                <span className="px-3 text-[10px] uppercase font-bold text-[#64748b]">or work email</span>
                <div className="flex-1 border-t border-[#222530]"></div>
              </div>

              {/* Input Form */}
              <form onSubmit={handleSubmit} className="space-y-3.5 text-left">
                {isSignUp && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-[#9ca3af]">Full Name</label>
                      <div className="relative">
                        <User className="w-3.5 h-3.5 text-[#64748b] absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Alex Johnson"
                          className="w-full bg-[#161820] border border-[#262936] focus:border-[#2563eb] rounded-xl pl-8 pr-3 py-2 text-xs text-white placeholder-[#52525b] focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-[#9ca3af]">Company Name</label>
                      <div className="relative">
                        <Building2 className="w-3.5 h-3.5 text-[#64748b] absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          required
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="Acme Corp"
                          className="w-full bg-[#161820] border border-[#262936] focus:border-[#2563eb] rounded-xl pl-8 pr-3 py-2 text-xs text-white placeholder-[#52525b] focus:outline-none transition-colors"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Email Field */}
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-[#9ca3af]">Work Email</label>
                  <div className="relative">
                    <Mail className="w-3.5 h-3.5 text-[#64748b] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@techcorp.io"
                      className="w-full bg-[#161820] border border-[#262936] focus:border-[#2563eb] rounded-xl pl-8 pr-3 py-2 text-xs text-white placeholder-[#52525b] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Password Field */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <label className="text-[11px] font-bold text-[#9ca3af]">Password</label>
                    {!isSignUp && (
                      <span className="text-[10px] text-[#60a5fa]">
                        Requires registered password
                      </span>
                    )}
                  </div>
                  <div className="relative">
                    <Lock className="w-3.5 h-3.5 text-[#64748b] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="At least 6 characters"
                      className="w-full bg-[#161820] border border-[#262936] focus:border-[#2563eb] rounded-xl pl-8 pr-9 py-2 text-xs text-white placeholder-[#52525b] focus:outline-none transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748b] hover:text-white"
                    >
                      {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5 text-[#64748b]" />}
                    </button>
                  </div>
                </div>

                {/* Industry Selector (only in Sign Up) */}
                {isSignUp && (
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-[#9ca3af]">Primary Business Model</label>
                    <select
                      value={industry}
                      onChange={(e) => setIndustry(e.target.value as any)}
                      className="w-full bg-[#161820] border border-[#262936] focus:border-[#2563eb] rounded-xl px-3 py-2 text-xs text-white focus:outline-none font-semibold"
                    >
                      <option value="SaaS">B2B SaaS / Software</option>
                      <option value="Subscription">Consumer Subscription</option>
                      <option value="E-commerce">E-Commerce &amp; Retail</option>
                      <option value="Telecom">Telecom &amp; ISP</option>
                      <option value="Other">Other Industry</option>
                    </select>
                  </div>
                )}

                {/* Terms Agreement */}
                {isSignUp && (
                  <div className="flex items-center gap-2 pt-1">
                    <input
                      type="checkbox"
                      id="termsAgree"
                      checked={agreedToTerms}
                      onChange={(e) => setAgreedToTerms(e.target.checked)}
                      className="rounded border-[#262936] bg-[#161820] text-[#2563eb] focus:ring-0 cursor-pointer"
                    />
                    <label htmlFor="termsAgree" className="text-[10px] text-[#71717a] cursor-pointer">
                      I agree to the <span className="text-[#9ca3af] underline">Terms of Service</span> and <span className="text-[#9ca3af] underline">Privacy Policy</span>.
                    </label>
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading || (isSignUp && !agreedToTerms)}
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] hover:from-[#3b82f6] hover:to-[#2563eb] disabled:opacity-50 text-white font-semibold text-xs shadow-md shadow-blue-600/30 transition-all cursor-pointer flex items-center justify-center gap-2 mt-3"
                >
                  {isLoading ? (
                    <div className="flex items-center gap-2">
                      <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Verifying with Firebase...</span>
                    </div>
                  ) : (
                    <>
                      <span>{isSignUp ? 'Create Free Account' : 'Sign In to RetainAI'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </form>

              {/* Bottom Switch Note */}
              <div className="text-center text-xs text-[#71717a] mt-5 pt-4 border-t border-[#1e212b]">
                {isSignUp ? 'Already have an account?' : "Don't have an account yet?"}{' '}
                <button
                  type="button"
                  onClick={() => {
                    setIsSignUp(!isSignUp);
                    setErrorMessage(null);
                  }}
                  className="text-[#60a5fa] font-bold hover:underline ml-1 cursor-pointer"
                >
                  {isSignUp ? 'Sign in here' : 'Sign up for free'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="w-full border-t border-[#181a20] py-6 px-6 bg-[#0a0b0d]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between text-xs text-[#71717a] gap-2">
          <span>&copy; 2026 RetainAI by Binary Bois. All rights reserved.</span>
          <div className="flex items-center gap-4 text-[#9ca3af]">
            <span className="text-[#60a5fa] font-bold">Built By Binary Bois</span>
            <span>&bull;</span>
            <span>Firebase Auth Verified</span>
            <span>&bull;</span>
            <span>256-bit Cloud Security</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
