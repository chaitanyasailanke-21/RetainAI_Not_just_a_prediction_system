import React, { useState } from 'react';
import { Customer, DatasetStats, ActiveTab, UserProfile } from './types';
import { Sidebar } from './components/Sidebar';
import { Navbar } from './components/Navbar';
import { ExecutiveDashboard } from './components/ExecutiveDashboard';
import { UploadDatasetPage } from './components/UploadDatasetPage';
import { AIRecommendations } from './components/AIRecommendations';
import { ExplainableAI } from './components/ExplainableAI';
import { CustomersList } from './components/CustomersList';
import { IndividualPrediction } from './components/IndividualPrediction';
import { UploadDatasetModal } from './components/UploadDatasetModal';
import { LandingPage } from './components/LandingPage';
import { NotificationsPanel } from './components/NotificationsPanel';
import { SettingsView } from './components/SettingsView';
import { AuthModal } from './components/AuthModal';
import { RiskMatrixView } from './components/RiskMatrixView';
import { CampaignGenerator } from './components/CampaignGenerator';
import { AICopilotModal } from './components/AICopilotModal';
import { ExecutiveReportModal } from './components/ExecutiveReportModal';
import { OnboardingModal } from './components/OnboardingModal';
import { SignUpPage } from './components/SignUpPage';

const EMPTY_STATS: DatasetStats = {
  totalCustomers: 0,
  highRiskCount: 0,
  mediumRiskCount: 0,
  lowRiskCount: 0,
  avgChurnProb: 0,
  mrrAtRisk: 0,
  isUploadedDataset: false,
};

export function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('landing');
  const [userLoggedIn, setUserLoggedIn] = useState<boolean>(false);
  const [userProfile, setUserProfile] = useState<UserProfile>({
    userId: 'USR-89241',
    name: 'Alex Johnson',
    email: 'alex@techcorp.io',
    company: 'TechCorp Inc.',
    role: 'Admin',
    industry: 'SaaS',
  });

  // Display Settings: Theme & Font Size
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [fontSize, setFontSize] = useState<'sm' | 'md' | 'lg' | 'xl'>('md');

  // Customer Data State - starts completely empty with NO random data
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [stats, setStats] = useState<DatasetStats>(EMPTY_STATS);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');

  // Modals & Panels
  const [isUploadOpen, setIsUploadOpen] = useState<boolean>(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState<boolean>(false);
  const [isAuthOpen, setIsAuthOpen] = useState<boolean>(false);
  const [isCopilotOpen, setIsCopilotOpen] = useState<boolean>(false);
  const [isReportOpen, setIsReportOpen] = useState<boolean>(false);
  const [isOnboardingOpen, setIsOnboardingOpen] = useState<boolean>(false);

  // Filter customers by navbar search term if non-empty
  const displayCustomers = searchTerm
    ? customers.filter(
        (c) =>
          c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          c.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
          c.id.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : customers;

  const handleDatasetImported = (newCustomers: Customer[], newStats: DatasetStats) => {
    setCustomers(newCustomers);
    setStats(newStats);
    if (newCustomers.length > 0) {
      setSelectedCustomer(newCustomers[0]);
    }
    setIsUploadOpen(false);
    setActiveTab('dashboard');
  };

  const handleSaveCustomer = (newCustomer: Customer) => {
    setCustomers((prev) => {
      const existingIdx = prev.findIndex(c => c.id === newCustomer.id || c.email === newCustomer.email);
      if (existingIdx >= 0) {
        const updated = [...prev];
        updated[existingIdx] = newCustomer;
        return updated;
      }
      return [newCustomer, ...prev];
    });
  };

  const handleLoginSuccess = (profileData?: Partial<UserProfile>) => {
    setUserLoggedIn(true);
    if (profileData) {
      setUserProfile((prev) => ({
        ...prev,
        ...profileData,
        userId: profileData.userId || prev.userId || `USR-${Math.floor(10000 + Math.random() * 90000)}`
      }));
    }
    setActiveTab('dashboard');
  };

  const handleLogout = () => {
    setUserLoggedIn(false);
    setActiveTab('landing');
  };

  const handleUpdateProfile = (newProfile: Partial<UserProfile>) => {
    setUserProfile((prev) => ({
      ...prev,
      ...newProfile,
    }));
  };

  const highRiskCount = customers.filter(c => c.riskLevel === 'High').length;
  const mediumRiskCount = customers.filter(c => c.riskLevel === 'Medium').length;
  const lowRiskCount = customers.filter(c => c.riskLevel === 'Low').length;

  const dynamicStats: DatasetStats = {
    ...stats,
    totalCustomers: customers.length,
    highRiskCount,
    mediumRiskCount,
    lowRiskCount,
    avgChurnProb: customers.length > 0 ? Math.round(customers.reduce((acc, c) => acc + c.churnProb, 0) / customers.length) : 0,
    mrrAtRisk: customers.filter(c => c.riskLevel === 'High').reduce((acc, c) => acc + c.mrr, 0) || (stats.isUploadedDataset ? stats.mrrAtRisk : 0),
  };

  // Check if unauthenticated user attempts to view internal tabs
  const isAuthGated = !userLoggedIn && activeTab !== 'landing' && activeTab !== 'signup' && activeTab !== 'login';
  const isFullPageView = activeTab === 'landing' || activeTab === 'signup' || activeTab === 'login' || isAuthGated;

  return (
    <div className={`min-h-screen ${theme === 'light' ? 'theme-light bg-[#f8fafc] text-[#0f172a]' : 'theme-dark bg-[#131313] text-[#e5e2e1]'} font-size-${fontSize} font-sans flex antialiased transition-colors duration-200`}>
      {/* Sidebar Navigation */}
      {!isFullPageView && (
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onOpenUpload={() => setIsUploadOpen(true)}
          onOpenAuth={() => setActiveTab('login')}
          userLoggedIn={userLoggedIn}
          onLogout={handleLogout}
          highRiskCount={highRiskCount}
          onOpenCopilot={() => setIsCopilotOpen(true)}
          userProfile={userProfile}
        />
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-x-hidden">
        {/* Top Navbar */}
        {!isFullPageView && (
          <Navbar
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            onOpenUpload={() => setIsUploadOpen(true)}
            onOpenNotifications={() => setIsNotificationsOpen(true)}
            unreadNotificationsCount={3}
          />
        )}

        {/* Dynamic View Rendering */}
        <main className={`flex-1 overflow-y-auto ${isFullPageView ? 'p-0' : 'p-6 sm:p-8 max-w-7xl w-full mx-auto pb-16'}`}>
          {/* Landing Page */}
          {activeTab === 'landing' && (
            <LandingPage
              setActiveTab={setActiveTab}
              onOpenUpload={() => setActiveTab('signup')}
              onOpenAuth={() => setActiveTab('login')}
            />
          )}

          {/* Authentication & Sign Up / Sign In */}
          {(activeTab === 'signup' || activeTab === 'login' || isAuthGated) && (
            <SignUpPage
              initialMode={activeTab === 'signup' ? 'signup' : 'login'}
              setActiveTab={setActiveTab}
              onLoginSuccess={handleLoginSuccess}
            />
          )}

          {/* Authenticated Application Views */}
          {userLoggedIn && activeTab === 'dashboard' && (
            <ExecutiveDashboard
              stats={dynamicStats}
              customers={displayCustomers}
              onSelectCustomer={(c) => setSelectedCustomer(c)}
              setActiveTab={setActiveTab}
              onOpenUpload={() => setActiveTab('upload-dataset')}
              onOpenReport={() => setIsReportOpen(true)}
              onOpenCopilot={() => setIsCopilotOpen(true)}
              userProfile={userProfile}
            />
          )}

          {userLoggedIn && activeTab === 'upload-dataset' && (
            <UploadDatasetPage
              onDatasetImported={handleDatasetImported}
              setActiveTab={setActiveTab}
              hasExistingData={customers.length > 0}
              totalCustomersCount={customers.length}
            />
          )}

          {userLoggedIn && activeTab === 'customers' && (
            <CustomersList
              customers={displayCustomers}
              onSelectCustomer={(c) => setSelectedCustomer(c)}
              setActiveTab={setActiveTab}
            />
          )}

          {userLoggedIn && activeTab === 'risk-matrix' && (
            <RiskMatrixView
              customers={displayCustomers}
              onSelectCustomer={(c) => setSelectedCustomer(c)}
              onOpenAction={(c) => {
                setSelectedCustomer(c);
                setActiveTab('campaigns');
              }}
            />
          )}

          {userLoggedIn && activeTab === 'campaigns' && (
            <CampaignGenerator
              customers={displayCustomers}
              selectedCustomer={selectedCustomer}
              onSelectCustomer={(c) => setSelectedCustomer(c)}
              onCampaignDispatched={() => setIsNotificationsOpen(true)}
            />
          )}

          {userLoggedIn && activeTab === 'predictions' && (
            <IndividualPrediction
              onSaveCustomer={handleSaveCustomer}
              onSelectCustomer={(c) => setSelectedCustomer(c)}
              setActiveTab={setActiveTab}
            />
          )}

          {userLoggedIn && (activeTab === 'recommendations' || activeTab === 'retention-actions') && (
            <AIRecommendations
              customers={customers}
              selectedCustomer={selectedCustomer}
              onSelectCustomer={(c) => setSelectedCustomer(c)}
            />
          )}

          {userLoggedIn && activeTab === 'explainability' && (
            <ExplainableAI
              customer={selectedCustomer!}
              customers={customers}
              onSelectCustomer={(c) => setSelectedCustomer(c)}
              setActiveTab={setActiveTab}
            />
          )}

          {userLoggedIn && activeTab === 'reports' && (
            <div className="space-y-6">
              <div className="p-8 rounded-3xl bg-gradient-to-r from-[#1c1b1b] via-[#1e293b] to-[#1c1b1b] border border-[#2e374d] text-center space-y-4">
                <h2 className="text-2xl font-black text-white">Executive Retention Intelligence Reports</h2>
                <p className="text-xs text-[#a3a19e] max-w-xl mx-auto">
                  Generate boardroom-ready quarterly churn risk breakdowns, revenue exposure summaries, and multi-channel ROI forecasts.
                </p>
                <button
                  onClick={() => setIsReportOpen(true)}
                  className="px-6 py-3 rounded-xl bg-[#0052cc] hover:bg-[#3b82f6] text-white text-xs font-extrabold shadow-lg transition-all cursor-pointer inline-flex items-center gap-2"
                >
                  <span>Open Executive Report Generator</span>
                </button>
              </div>
            </div>
          )}

          {userLoggedIn && activeTab === 'notifications' && (
            <div className="space-y-4">
              <h1 className="text-2xl font-black text-white">Notifications &amp; Real-Time Alerts</h1>
              <div className="p-6 rounded-3xl bg-[#1c1b1b] border border-[#262626] space-y-3">
                <div className="p-4 rounded-2xl bg-blue-500/10 border border-blue-500/20">
                  <p className="text-xs font-bold text-blue-300">ML Engine Ready</p>
                  <p className="text-[11px] text-[#aaa]">
                    {customers.length > 0
                      ? `Global SHAP importance calculated for ${customers.length} accounts.`
                      : 'No dataset loaded yet. Ingest your CSV or JSON file in the Upload Studio.'}
                  </p>
                </div>
              </div>
            </div>
          )}

          {userLoggedIn && activeTab === 'settings' && (
            <SettingsView
              theme={theme}
              onToggleTheme={(t) => setTheme(t)}
              fontSize={fontSize}
              onUpdateFontSize={(s) => setFontSize(s)}
              userProfile={userProfile}
              onUpdateProfile={handleUpdateProfile}
            />
          )}
        </main>
      </div>

      {/* Modals & Overlays */}
      <UploadDatasetModal
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        onDatasetImported={handleDatasetImported}
      />

      <NotificationsPanel
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      <AICopilotModal
        isOpen={isCopilotOpen}
        onClose={() => setIsCopilotOpen(false)}
        stats={dynamicStats}
        customers={customers}
        onSelectCustomer={(c) => setSelectedCustomer(c)}
        setActiveTab={setActiveTab}
      />

      <ExecutiveReportModal
        isOpen={isReportOpen}
        onClose={() => setIsReportOpen(false)}
        stats={dynamicStats}
        customers={customers}
      />

      <OnboardingModal
        isOpen={isOnboardingOpen}
        onClose={() => setIsOnboardingOpen(false)}
        onComplete={() => setIsOnboardingOpen(false)}
      />
    </div>
  );
}

export default App;
