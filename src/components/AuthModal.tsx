import React, { useState } from 'react';
import { X, Mail, Lock, User, Building2, Eye, EyeOff, ArrowRight, AlertCircle } from 'lucide-react';
import { registerWithEmail, loginWithEmail, loginWithGithub, loginWithGoogle } from '../utils/firebase';
import { FlashyBinaryBoisBanner } from './FlashyBinaryBoisBanner';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (userData?: any) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess,
}) => {
  const [isSignUp, setIsSignUp] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [showBinaryBoisBanner, setShowBinaryBoisBanner] = useState<boolean>(false);
  const [bannerActionText, setBannerActionText] = useState<string>('Authenticating with Firebase...');

  if (!isOpen) return null;

  const triggerBinaryBoisAnimation = (actionText: string) => {
    setBannerActionText(actionText);
    setShowBinaryBoisBanner(true);
    setTimeout(() => {
      setShowBinaryBoisBanner(false);
    }, 2400);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setIsLoading(true);

    triggerBinaryBoisAnimation(isSignUp ? 'By Binary Bois — Registering Account...' : 'By Binary Bois — Verifying Credentials...');

    try {
      if (isSignUp) {
        if (password.length < 6) {
          throw new Error('Password must be at least 6 characters.');
        }
        const registered = await registerWithEmail(
          email.trim(),
          password,
          name.trim() || email.split('@')[0],
          company.trim() || 'TechCorp Inc.',
          'SaaS'
        );

        setTimeout(() => {
          setIsLoading(false);
          onLoginSuccess({
            userId: registered.uid,
            name: registered.fullName,
            email: registered.email,
            company: registered.companyName,
            role: 'Admin',
            industry: 'SaaS'
          });
          onClose();
        }, 1000);
      } else {
        const loggedIn = await loginWithEmail(email.trim(), password);

        setTimeout(() => {
          setIsLoading(false);
          onLoginSuccess({
            userId: loggedIn.uid,
            name: loggedIn.fullName,
            email: loggedIn.email,
            company: loggedIn.companyName,
            role: 'Admin',
            industry: 'SaaS'
          });
          onClose();
        }, 1000);
      }
    } catch (err: any) {
      setIsLoading(false);
      let msg = err.message || 'Authentication failed.';
      if (err.code === 'auth/user-not-found' || err.code === 'auth/invalid-credential' || err.code === 'auth/wrong-password') {
        msg = 'No registered user found with these credentials. Please sign up first.';
      } else if (err.code === 'auth/email-already-in-use') {
        msg = 'Email is already registered. Please switch to Sign In.';
      }
      setErrorMessage(msg);
    }
  };

  const handleOAuth = async (provider: 'Google' | 'GitHub') => {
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
          industry: 'SaaS'
        });
        onClose();
      }, 1000);
    } catch (err: any) {
      setIsLoading(false);
      if (err.code !== 'auth/popup-closed-by-user') {
        setErrorMessage(err.message || `Failed to authenticate with ${provider}.`);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      {/* Flashy By Binary Bois Banner */}
      <FlashyBinaryBoisBanner isVisible={showBinaryBoisBanner} actionText={bannerActionText} />

      <div className="w-full max-w-md bg-[#101216] border border-[#22252e] rounded-3xl shadow-2xl shadow-black/80 overflow-hidden p-6 sm:p-7 relative space-y-5 text-left">
        {/* Top Accent Gradient Border */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-500 via-sky-400 to-teal-400"></div>

        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-[#71717a] hover:text-white bg-[#181a22] border border-[#272a38] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Brand Header */}
        <div className="space-y-1.5 pt-1">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-7 h-7 rounded-lg bg-[#141b2d] border border-[#25324d] flex items-center justify-center text-[#3b82f6]">
              <span className="font-black text-xs text-blue-400">R</span>
            </div>
            <span className="font-bold text-sm text-white tracking-tight">RetainAI</span>
            <span className="px-2 py-0.5 rounded-full bg-[#1e1b4b] border border-[#3b82f6]/30 text-[9px] font-bold text-[#93c5fd]">
              By Binary Bois
            </span>
          </div>

          <h2 className="text-xl font-bold text-white">
            {isSignUp ? 'Create your RetainAI Account' : 'Welcome back to RetainAI'}
          </h2>
          <p className="text-xs text-[#9ca3af]">
            {isSignUp
              ? 'Start predicting and preventing customer churn today with Firebase Auth.'
              : 'Sign in to access your executive customer risk dashboard.'}
          </p>
        </div>

        {/* Error Notification */}
        {errorMessage && (
          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* OAuth Buttons */}
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            disabled={isLoading}
            onClick={() => handleOAuth('Google')}
            className="flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-[#161820] hover:bg-[#1f222d] disabled:opacity-50 border border-[#252834] text-xs font-semibold text-white transition-all cursor-pointer"
          >
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24">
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
            onClick={() => handleOAuth('GitHub')}
            className="flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-[#161820] hover:bg-[#1f222d] disabled:opacity-50 border border-[#252834] text-xs font-semibold text-white transition-all cursor-pointer"
          >
            <svg className="w-3.5 h-3.5 fill-white" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
            <span>GitHub</span>
          </button>
        </div>

        {/* Divider */}
        <div className="flex items-center my-2">
          <div className="flex-1 border-t border-[#222530]"></div>
          <span className="px-3 text-[10px] uppercase font-bold text-[#64748b]">or work email</span>
          <div className="flex-1 border-t border-[#222530]"></div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-3.5">
          {isSignUp && (
            <>
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-[#9ca3af]">Full Name</label>
                <div className="relative">
                  <User className="w-3.5 h-3.5 text-[#64748b] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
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
                    placeholder="TechCorp Inc."
                    className="w-full bg-[#161820] border border-[#262936] focus:border-[#2563eb] rounded-xl pl-8 pr-3 py-2 text-xs text-white placeholder-[#52525b] focus:outline-none transition-colors"
                  />
                </div>
              </div>
            </>
          )}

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

          <div className="space-y-1">
            <label className="text-[11px] font-bold text-[#9ca3af]">Password</label>
            <div className="relative">
              <Lock className="w-3.5 h-3.5 text-[#64748b] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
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

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-2.5 rounded-xl bg-[#2563eb] hover:bg-blue-600 disabled:opacity-50 text-white font-semibold text-xs shadow-md shadow-blue-600/30 transition-all cursor-pointer flex items-center justify-center gap-1.5 mt-2"
          >
            {isLoading ? (
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Verifying...</span>
              </div>
            ) : (
              <>
                <span>{isSignUp ? 'Create Account' : 'Sign In'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </form>

        {/* Toggle Mode */}
        <div className="text-center text-xs text-[#71717a] pt-3 border-t border-[#1e212b]">
          {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
          <button
            type="button"
            onClick={() => {
              setIsSignUp(!isSignUp);
              setErrorMessage(null);
            }}
            className="text-[#60a5fa] font-bold hover:underline ml-1 cursor-pointer"
          >
            {isSignUp ? 'Sign In' : 'Sign Up'}
          </button>
        </div>
      </div>
    </div>
  );
};
