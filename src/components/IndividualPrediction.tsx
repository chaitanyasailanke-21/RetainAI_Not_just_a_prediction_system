import React, { useState } from 'react';
import { Customer, ActiveTab, ShapFactor } from '../types';
import {
  Sparkles,
  Zap,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  Phone,
  Wifi,
  ShieldCheck,
  Tv,
  Film,
  Headphones,
  HardDrive,
  DollarSign,
  Calendar,
  CreditCard,
  User,
  ArrowRight,
  TrendingUp,
  BrainCircuit,
  FileText,
  Mail,
  Building,
  Clock,
  Layers,
  UtensilsCrossed,
  PlaySquare,
  ShoppingBag,
  Sliders,
  Check,
  Plus,
  X,
  Bug,
  Tag,
  Smile,
  Frown,
  Meh
} from 'lucide-react';

interface IndividualPredictionProps {
  onSaveCustomer: (customer: Customer) => void;
  onSelectCustomer: (customer: Customer) => void;
  setActiveTab: (tab: ActiveTab) => void;
}

const COMMON_COMPETITORS_BY_CATEGORY: Record<string, string[]> = {
  'Streaming / OTT': ['Netflix', 'Amazon Prime Video', 'Disney+ / Hotstar', 'HBO Max', 'YouTube Premium', 'Apple TV+', 'Hulu'],
  'Food & Quick Commerce': ['Swiggy', 'Zomato', 'UberEats', 'DoorDash', 'Blinkit / Zepto', 'Instacart', 'Dunzo'],
  'SaaS & Productivity': ['Microsoft 365', 'Slack / Teams', 'Notion', 'Jira / Asana', 'Zoom', 'Salesforce'],
  'Telecom & Broadband': ['Verizon', 'AT&T', 'Comcast / Xfinity', 'Charter / Spectrum', 'T-Mobile Home Internet']
};

export const IndividualPrediction: React.FC<IndividualPredictionProps> = ({
  onSaveCustomer,
  onSelectCustomer,
  setActiveTab,
}) => {
  // App Domain / Category
  const [appUsageCategory, setAppUsageCategory] = useState<string>('Streaming / OTT');

  // Customer Identity
  const [customerName, setCustomerName] = useState<string>('Jordan Vance');
  const [companyName, setCompanyName] = useState<string>('Nexus Dynamics');
  const [customerEmail, setCustomerEmail] = useState<string>('jordan.vance@nexus.io');

  // Usage & Engagement Metrics (New requested variables)
  const [watchHoursPerWeek, setWatchHoursPerWeek] = useState<number>(3.5);
  const [ordersPerMonth, setOrdersPerMonth] = useState<number>(4);
  const [lastLoginDaysAgo, setLastLoginDaysAgo] = useState<number>(8);
  const [appCrashes30d, setAppCrashes30d] = useState<number>(2);

  // Multi-Platform Competitor Exposure (Multi-Homing)
  const [concurrentPlatforms, setConcurrentPlatforms] = useState<string[]>(['Netflix', 'Amazon Prime Video']);
  const [customCompetitorInput, setCustomCompetitorInput] = useState<string>('');

  // Customer Sentiment & Price Sensitivity
  const [npsScore, setNpsScore] = useState<number>(4); // 1-10
  const [discountSensitivity, setDiscountSensitivity] = useState<'High' | 'Medium' | 'Low'>('High');

  // Demographics & Account Details
  const [gender, setGender] = useState<string>('Female');
  const [tenureMonths, setTenureMonths] = useState<number>(8);
  const [contractType, setContractType] = useState<'Month-to-month' | 'One year' | 'Two year'>('Month-to-month');
  const [monthlyCharges, setMonthlyCharges] = useState<number>(89.50);
  const [totalCharges, setTotalCharges] = useState<number>(716.00);
  const [paymentMethod, setPaymentMethod] = useState<'Electronic check' | 'Mailed check' | 'Bank transfer (auto)' | 'Credit card (auto)'>('Electronic check');

  // Account Toggles
  const [seniorCitizen, setSeniorCitizen] = useState<boolean>(false);
  const [partner, setPartner] = useState<boolean>(true);
  const [dependents, setDependents] = useState<boolean>(false);
  const [paperlessBilling, setPaperlessBilling] = useState<boolean>(true);

  // Service Subscriptions
  const [phoneService, setPhoneService] = useState<boolean>(true);
  const [multipleLines, setMultipleLines] = useState<boolean>(false);
  const [internetService, setInternetService] = useState<'Fiber optic' | 'DSL' | 'No'>('Fiber optic');
  const [onlineSecurity, setOnlineSecurity] = useState<boolean>(false);
  const [onlineBackup, setOnlineBackup] = useState<boolean>(false);
  const [deviceProtection, setDeviceProtection] = useState<boolean>(true);
  const [techSupport, setTechSupport] = useState<boolean>(false);
  const [streamingTv, setStreamingTv] = useState<boolean>(true);
  const [streamingMovies, setStreamingMovies] = useState<boolean>(true);

  // Prediction State
  const [isCalculating, setIsCalculating] = useState<boolean>(false);
  const [predictionResult, setPredictionResult] = useState<{
    customer: Customer;
    calculatedAt: string;
  } | null>(null);

  // Toggle Competitor Platform
  const handleToggleCompetitor = (platform: string) => {
    if (concurrentPlatforms.includes(platform)) {
      setConcurrentPlatforms(concurrentPlatforms.filter(p => p !== platform));
    } else {
      setConcurrentPlatforms([...concurrentPlatforms, platform]);
    }
  };

  // Add Custom Competitor
  const handleAddCustomCompetitor = (e: React.FormEvent) => {
    e.preventDefault();
    if (customCompetitorInput.trim() && !concurrentPlatforms.includes(customCompetitorInput.trim())) {
      setConcurrentPlatforms([...concurrentPlatforms, customCompetitorInput.trim()]);
      setCustomCompetitorInput('');
    }
  };

  // Remove Competitor
  const handleRemoveCompetitor = (platform: string) => {
    setConcurrentPlatforms(concurrentPlatforms.filter(p => p !== platform));
  };

  // Reset Form
  const handleClearForm = () => {
    setAppUsageCategory('Streaming / OTT');
    setCustomerName('New Customer');
    setCompanyName('Acme Global');
    setCustomerEmail('client@acmeglobal.com');
    setWatchHoursPerWeek(10.0);
    setOrdersPerMonth(5);
    setLastLoginDaysAgo(2);
    setAppCrashes30d(0);
    setConcurrentPlatforms([]);
    setNpsScore(7);
    setDiscountSensitivity('Medium');
    setGender('Female');
    setTenureMonths(12);
    setContractType('Month-to-month');
    setMonthlyCharges(75.00);
    setTotalCharges(900.00);
    setPaymentMethod('Electronic check');
    setSeniorCitizen(false);
    setPartner(false);
    setDependents(false);
    setPaperlessBilling(true);
    setPhoneService(true);
    setMultipleLines(false);
    setInternetService('Fiber optic');
    setOnlineSecurity(false);
    setOnlineBackup(false);
    setDeviceProtection(false);
    setTechSupport(false);
    setStreamingTv(false);
    setStreamingMovies(false);
    setPredictionResult(null);
  };

  // Preset 1: High Risk OTT Streamer with Multi-Homing & Low Watch Hours
  const handleLoadHighRiskPreset = () => {
    setAppUsageCategory('Streaming / OTT');
    setCustomerName('Marcus Sterling');
    setCompanyName('Sterling Media');
    setCustomerEmail('marcus@sterling.co');
    setWatchHoursPerWeek(2.5); // Under-utilization
    setOrdersPerMonth(1);
    setLastLoginDaysAgo(14);
    setAppCrashes30d(3);
    setConcurrentPlatforms(['Netflix', 'Amazon Prime Video', 'Disney+ / Hotstar', 'HBO Max']);
    setNpsScore(3); // Detractor
    setDiscountSensitivity('High');
    setGender('Male');
    setTenureMonths(4);
    setContractType('Month-to-month');
    setMonthlyCharges(112.40);
    setTotalCharges(449.60);
    setPaymentMethod('Electronic check');
    setSeniorCitizen(true);
    setPartner(false);
    setDependents(false);
    setPaperlessBilling(true);
    setPhoneService(true);
    setMultipleLines(true);
    setInternetService('Fiber optic');
    setOnlineSecurity(false);
    setOnlineBackup(false);
    setDeviceProtection(false);
    setTechSupport(false);
    setStreamingTv(true);
    setStreamingMovies(true);
  };

  // Preset 2: Food App Multi-Homer (Swiggy + Zomato + UberEats)
  const handleLoadFoodMultiHomerPreset = () => {
    setAppUsageCategory('Food & Quick Commerce');
    setCustomerName('Priya Sharma');
    setCompanyName('Urban Eats Hub');
    setCustomerEmail('priya.sharma@urbaneats.io');
    setWatchHoursPerWeek(6.0);
    setOrdersPerMonth(2);
    setLastLoginDaysAgo(10);
    setAppCrashes30d(4);
    setConcurrentPlatforms(['Swiggy', 'Zomato', 'UberEats']);
    setNpsScore(4);
    setDiscountSensitivity('High');
    setGender('Female');
    setTenureMonths(7);
    setContractType('Month-to-month');
    setMonthlyCharges(79.00);
    setTotalCharges(553.00);
    setPaymentMethod('Electronic check');
    setSeniorCitizen(false);
    setPartner(true);
    setDependents(false);
    setPaperlessBilling(true);
    setPhoneService(true);
    setMultipleLines(false);
    setInternetService('Fiber optic');
    setOnlineSecurity(false);
    setOnlineBackup(false);
    setDeviceProtection(true);
    setTechSupport(false);
    setStreamingTv(false);
    setStreamingMovies(false);
  };

  // Preset 3: Loyal Exclusive Champion (Single platform, high watch time)
  const handleLoadLoyalPreset = () => {
    setAppUsageCategory('Streaming / OTT');
    setCustomerName('Elena Rostova');
    setCompanyName('Rostova Analytics');
    setCustomerEmail('elena@rostova.org');
    setWatchHoursPerWeek(28.5); // High power consumption
    setOrdersPerMonth(18);
    setLastLoginDaysAgo(1);
    setAppCrashes30d(0);
    setConcurrentPlatforms([]); // Exclusive loyalist
    setNpsScore(10); // Promoter
    setDiscountSensitivity('Low');
    setGender('Female');
    setTenureMonths(48);
    setContractType('Two year');
    setMonthlyCharges(64.20);
    setTotalCharges(3081.60);
    setPaymentMethod('Credit card (auto)');
    setSeniorCitizen(false);
    setPartner(true);
    setDependents(true);
    setPaperlessBilling(false);
    setPhoneService(true);
    setMultipleLines(true);
    setInternetService('DSL');
    setOnlineSecurity(true);
    setOnlineBackup(true);
    setDeviceProtection(true);
    setTechSupport(true);
    setStreamingTv(false);
    setStreamingMovies(false);
  };

  // Calculate ML Churn Risk Algorithm with full SHAP attribution
  const handleGeneratePrediction = (e: React.FormEvent) => {
    e.preventDefault();
    setIsCalculating(true);

    setTimeout(() => {
      // Base churn probability calculation using log-odds model
      let logOdds = -0.5; // Base intercept (~38% base churn)
      const shapFactors: ShapFactor[] = [];

      // 1. Contract factor
      if (contractType === 'Month-to-month') {
        logOdds += 1.35;
        shapFactors.push({
          id: '1',
          name: 'Month-to-Month Contract',
          impact: 0.36,
          detail: 'Month-to-month commitment with zero exit barriers',
          category: 'Contract'
        });
      } else if (contractType === 'One year') {
        logOdds -= 0.65;
        shapFactors.push({
          id: '1',
          name: 'Annual Contract Lock-in',
          impact: -0.18,
          detail: '12-month lock-in provides retention stability',
          category: 'Contract'
        });
      } else {
        logOdds -= 1.5;
        shapFactors.push({
          id: '1',
          name: 'Two-Year Enterprise Contract',
          impact: -0.34,
          detail: '24-month agreement strongly reinforces loyalty',
          category: 'Contract'
        });
      }

      // 2. Watch Hours / App Consumption Engagement
      if (watchHoursPerWeek < 4) {
        logOdds += 1.15;
        shapFactors.push({
          id: 'watch-hours',
          name: `Critical Under-Consumption (${watchHoursPerWeek}h/wk)`,
          impact: 0.29,
          detail: `Only ${watchHoursPerWeek} hrs/week active app consumption; customer is dropping out of routine`,
          category: 'Usage'
        });
      } else if (watchHoursPerWeek >= 20) {
        logOdds -= 1.2;
        shapFactors.push({
          id: 'watch-hours',
          name: `Power Habit Consumption (${watchHoursPerWeek}h/wk)`,
          impact: -0.28,
          detail: `${watchHoursPerWeek} hrs/week establishes deep daily lifestyle stickiness`,
          category: 'Usage'
        });
      } else if (watchHoursPerWeek >= 10) {
        logOdds -= 0.45;
        shapFactors.push({
          id: 'watch-hours',
          name: `Healthy App Consumption (${watchHoursPerWeek}h/wk)`,
          impact: -0.12,
          detail: 'Consistent regular session cadence protects against disengagement',
          category: 'Usage'
        });
      }

      // 3. Multi-Platform Competitor Multi-Homing
      const compCount = concurrentPlatforms.length;
      if (compCount >= 3) {
        logOdds += 1.3;
        shapFactors.push({
          id: 'competitors',
          name: `High Competitor Multi-Homing (${compCount} Apps)`,
          impact: 0.33,
          detail: `Concurrently active on ${concurrentPlatforms.join(', ')}; highly vulnerable to rival promotions`,
          category: 'Usage'
        });
      } else if (compCount >= 1) {
        logOdds += 0.55;
        shapFactors.push({
          id: 'competitors',
          name: `Active Competitor Exposure (${concurrentPlatforms.join(', ')})`,
          impact: 0.16,
          detail: `Shares attention budget with ${concurrentPlatforms.join(', ')}`,
          category: 'Usage'
        });
      } else {
        logOdds -= 0.75;
        shapFactors.push({
          id: 'competitors',
          name: 'Platform Exclusive Loyalty',
          impact: -0.19,
          detail: 'No rival service overlap; zero competitor distraction',
          category: 'Usage'
        });
      }

      // 4. Net Promoter Score (NPS) Sentiment
      if (npsScore <= 4) {
        logOdds += 1.25;
        shapFactors.push({
          id: 'nps-score',
          name: `Detractor Sentiment (NPS ${npsScore}/10)`,
          impact: 0.31,
          detail: `Customer sentiment is in critical red zone; indicates high cancellation urgency`,
          category: 'Support'
        });
      } else if (npsScore >= 9) {
        logOdds -= 1.1;
        shapFactors.push({
          id: 'nps-score',
          name: `Brand Promoter (NPS ${npsScore}/10)`,
          impact: -0.27,
          detail: 'High satisfaction and advocacy provides strong retention insulation',
          category: 'Support'
        });
      }

      // 5. App Defect & Crash Friction
      if (appCrashes30d >= 3) {
        logOdds += 0.85;
        shapFactors.push({
          id: 'app-crashes',
          name: `Technical Friction (${appCrashes30d} Crashes/Failures)`,
          impact: 0.22,
          detail: `${appCrashes30d} app crashes/ordering failures recorded in last 30 days`,
          category: 'Support'
        });
      }

      // 6. Inactivity / Days since last login
      if (lastLoginDaysAgo >= 10) {
        logOdds += 0.75;
        shapFactors.push({
          id: 'inactivity',
          name: `Inactivity Window (${lastLoginDaysAgo} Days)`,
          impact: 0.20,
          detail: `No app opens or transactions in the last ${lastLoginDaysAgo} days`,
          category: 'Usage'
        });
      } else if (lastLoginDaysAgo <= 1) {
        logOdds -= 0.5;
        shapFactors.push({
          id: 'inactivity',
          name: 'Daily Active Habit',
          impact: -0.14,
          detail: 'Active within last 24 hours',
          category: 'Usage'
        });
      }

      // 7. Tenure factor
      if (tenureMonths <= 6) {
        logOdds += 0.8;
        shapFactors.push({
          id: 'tenure',
          name: `Onboarding Volatility (${tenureMonths} Mo Tenure)`,
          impact: 0.21,
          detail: `Under 6 months on platform; still forming usage habits`,
          category: 'Contract'
        });
      } else if (tenureMonths >= 36) {
        logOdds -= 0.9;
        shapFactors.push({
          id: 'tenure',
          name: `Long Account Tenure (${tenureMonths} Mo)`,
          impact: -0.24,
          detail: `${tenureMonths} months of established retention history`,
          category: 'Contract'
        });
      }

      // 8. Monthly charges & Billing
      if (monthlyCharges >= 95) {
        logOdds += 0.65;
        shapFactors.push({
          id: 'charge',
          name: 'High Monthly Billing Tier',
          impact: 0.18,
          detail: `$${monthlyCharges.toFixed(2)}/mo is in the top price sensitivity bracket`,
          category: 'Billing'
        });
      } else if (monthlyCharges <= 45) {
        logOdds -= 0.5;
        shapFactors.push({
          id: 'charge',
          name: 'Low Cost Affordability',
          impact: -0.13,
          detail: `$${monthlyCharges.toFixed(2)}/mo provides high perceived cost efficiency`,
          category: 'Billing'
        });
      }

      // 9. Payment method
      if (paymentMethod === 'Electronic check') {
        logOdds += 0.35;
        shapFactors.push({
          id: 'payment',
          name: 'Manual Electronic Check Billing',
          impact: 0.11,
          detail: 'Manual check payments correlate with higher dropout rate',
          category: 'Billing'
        });
      } else if (paymentMethod === 'Credit card (auto)' || paymentMethod === 'Bank transfer (auto)') {
        logOdds -= 0.4;
        shapFactors.push({
          id: 'payment',
          name: 'Auto-Pay Recurring Billing',
          impact: -0.12,
          detail: 'Automated billing reduces accidental renewal churn',
          category: 'Billing'
        });
      }

      // 10. Tech Support & Ecosystem modules
      if (techSupport) {
        logOdds -= 0.5;
        shapFactors.push({
          id: 'tech-support',
          name: 'Dedicated Tech Support',
          impact: -0.15,
          detail: 'Dedicated support prevents frustration from unresolved incidents',
          category: 'Support'
        });
      }

      // Calculate final probability using logistic sigmoid
      const prob = 1 / (1 + Math.exp(-logOdds));
      const finalChurnProb = Math.min(Math.max(Math.round(prob * 100), 3), 97);

      let riskLevel: 'High' | 'Medium' | 'Low' = 'Low';
      if (finalChurnProb >= 65) riskLevel = 'High';
      else if (finalChurnProb >= 35) riskLevel = 'Medium';

      // Sort SHAP factors by absolute impact descending
      shapFactors.sort((a, b) => Math.abs(b.impact) - Math.abs(a.impact));

      // Tailor Recommended Action
      let recommendedAction = 'Maintain Standard Proactive Engagement';
      let spicyAiNotes = '';

      if (compCount >= 2 && finalChurnProb >= 55) {
        const rivalNames = concurrentPlatforms.slice(0, 2).join(' & ');
        recommendedAction = `Exclusive Content Pass & Anti-Competitor Lock-in (vs ${rivalNames})`;
        spicyAiNotes = `⚔️ High competitor cross-shopping (${compCount} rival platforms active). The user is actively comparing value against ${rivalNames}. Deploy an exclusive content or delivery pass to reclaim mindshare before renewal.`;
      } else if (watchHoursPerWeek < 4 && finalChurnProb >= 55) {
        recommendedAction = 'Algorithmic Content Highlight Email & Curated Push Drop';
        spicyAiNotes = `📉 Severe watch-time cliff (<${watchHoursPerWeek} hrs/week). The customer is slipping out of daily routine. Trigger an algorithmic content highlight email matched to their top genres.`;
      } else if (npsScore <= 4) {
        recommendedAction = 'Senior Support Outreach Call & Technical Defect Audit';
        spicyAiNotes = `⚠️ Critical sentiment rating (NPS ${npsScore}/10). Customer is actively dissatisfied. Bypass generic marketing promos and deploy a direct phone outreach from senior support leadership.`;
      } else if (contractType === 'Month-to-month' && monthlyCharges >= 85) {
        recommendedAction = '15% Discount on 12-Month Annual Lock-in';
        spicyAiNotes = '🔥 This customer is flashing a warning signal. Don\'t wait for the cancellation — convert this month-to-month volatility into annual stability with a targeted 15% rate freeze.';
      } else if (techSupport && finalChurnProb < 35) {
        recommendedAction = 'VIP Advisory Board Invitation & Early Feature Access';
        spicyAiNotes = '🌟 Top-tier brand champion. Reinforce loyalty with executive roundtables and early beta access rather than unnecessary price concessions.';
      } else {
        recommendedAction = 'Service Bundle Upgrade & Proactive Account Review';
        spicyAiNotes = '💡 Model detects moderate retention opportunity. Deepen workflow integration through a customized service bundle.';
      }

      const generatedCustomer: Customer = {
        id: `#IND-${Math.floor(1000 + Math.random() * 9000)}`,
        name: customerName || 'Individual Customer',
        company: companyName || 'Enterprise Account',
        email: customerEmail || 'customer@example.com',
        churnProb: finalChurnProb,
        riskLevel,
        tenureMonths,
        contractType,
        monthlyCharges,
        totalCharges,
        mrr: monthlyCharges,
        supportTickets30d: techSupport ? 0 : 3,
        lastLoginDaysAgo,
        attachedServicesCount: [phoneService, multipleLines, onlineSecurity, onlineBackup, deviceProtection, techSupport, streamingTv, streamingMovies].filter(Boolean).length,
        paymentMethod: paymentMethod === 'Credit card (auto)' ? 'Credit Card' : paymentMethod === 'Bank transfer (auto)' ? 'Bank Transfer' : 'Electronic Check',
        shapFactors,
        recommendedAction,
        aiNotes: spicyAiNotes,
        appUsageCategory,
        watchHoursPerWeek,
        ordersPerMonth,
        concurrentPlatforms,
        competitorCount: compCount,
        npsScore,
        discountSensitivity,
        appCrashes30d
      };

      setPredictionResult({
        customer: generatedCustomer,
        calculatedAt: new Date().toLocaleTimeString()
      });
      setIsCalculating(false);
    }, 600);
  };

  return (
    <div className="p-6 lg:p-10 max-w-6xl mx-auto space-y-8 pb-24 text-[#e5e2e1]">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#0052cc] to-[#4d8eff] flex items-center justify-center text-white shadow-md shadow-blue-500/20">
              <Zap className="w-5 h-5" />
            </div>
            <h1 className="text-2xl lg:text-3xl font-extrabold text-white tracking-tight">Individual Prediction</h1>
          </div>
          <p className="text-xs sm:text-sm text-[#8e8d8a] mt-1.5 max-w-3xl leading-relaxed">
            Perform real-time churn risk assessment for individual customer profiles. Input customer attributes, watch hours, competitor multi-homing, and sentiment to generate instant risk predictions and personalized retention recommendations.
          </p>
        </div>

        {/* Quick Demo Presets */}
        <div className="flex flex-wrap items-center gap-2 self-start md:self-auto">
          <span className="text-xs font-semibold text-[#777]">Presets:</span>
          <button
            type="button"
            onClick={handleLoadHighRiskPreset}
            className="px-3 py-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <span>High Risk OTT</span>
          </button>
          <button
            type="button"
            onClick={handleLoadFoodMultiHomerPreset}
            className="px-3 py-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <span>Food App Multi-Homer</span>
          </button>
          <button
            type="button"
            onClick={handleLoadLoyalPreset}
            className="px-3 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <span>Loyal Champion</span>
          </button>
        </div>
      </div>

      {/* Info Callout Section */}
      <div className="p-5 rounded-2xl bg-[#1c1b1b] border-l-4 border-l-[#4d8eff] border border-[#282828] shadow-sm flex items-start gap-3.5">
        <div className="w-8 h-8 rounded-xl bg-blue-500/10 text-[#4d8eff] flex items-center justify-center shrink-0 mt-0.5">
          <BrainCircuit className="w-4 h-4" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-white">Customer Risk &amp; Usage Assessment</h3>
          <p className="text-xs text-[#a3a19e] mt-0.5 leading-relaxed">
            Answer questions about the user&apos;s product consumption (e.g. watch hours per week, food orders frequency), concurrent rival platform usage (Netflix, Prime, Swiggy, Zomato), friction signals, and contract terms to compute their ML churn probability.
          </p>
        </div>
      </div>

      {/* Main Form & Results Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left / Top Form (8 cols on large screen) */}
        <form onSubmit={handleGeneratePrediction} className="lg:col-span-8 space-y-6">
          {/* Category / Vertical Selector */}
          <section className="bg-[#1c1b1b] rounded-2xl border border-[#282828] overflow-hidden shadow-md">
            <div className="bg-[#222121] px-6 py-3.5 border-b border-[#282828] flex items-center justify-between">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#adc6ff] flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#4d8eff]" />
                <span>Product Domain &amp; Archetype</span>
              </h4>
              <span className="text-[11px] text-[#777]">Engagement Domain</span>
            </div>

            <div className="p-6">
              <label className="block text-xs font-bold text-[#a3a19e] mb-2">Select Application Category</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  { id: 'Streaming / OTT', label: 'Streaming / OTT', icon: PlaySquare },
                  { id: 'Food & Quick Commerce', label: 'Food & Commerce', icon: UtensilsCrossed },
                  { id: 'SaaS & Productivity', label: 'SaaS / B2B', icon: Building },
                  { id: 'Telecom & Broadband', label: 'Telecom / ISP', icon: Wifi }
                ].map((item) => {
                  const Icon = item.icon;
                  const isSelected = appUsageCategory === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setAppUsageCategory(item.id)}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                        isSelected
                          ? 'bg-[#0052cc]/15 border-[#4d8eff] text-white shadow-sm'
                          : 'bg-[#131313] border-[#2c2c2c] text-[#a3a19e] hover:border-[#444]'
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${isSelected ? 'text-[#4d8eff]' : 'text-[#666]'}`} />
                      <span className="text-xs font-bold">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Account Profile Details */}
          <section className="bg-[#1c1b1b] rounded-2xl border border-[#282828] overflow-hidden shadow-md">
            <div className="bg-[#222121] px-6 py-3.5 border-b border-[#282828] flex items-center justify-between">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#adc6ff] flex items-center gap-2">
                <User className="w-4 h-4 text-[#4d8eff]" />
                <span>Customer Identity &amp; Account</span>
              </h4>
              <span className="text-[11px] text-[#777]">Account Metadata</span>
            </div>

            <div className="p-6 grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-[#a3a19e]">Customer Full Name</label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#666] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Jordan Vance"
                    className="w-full bg-[#131313] border border-[#2c2c2c] focus:border-[#4d8eff] rounded-xl pl-9 pr-3 py-2 text-xs font-semibold text-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-[#a3a19e]">Company / Organization</label>
                <div className="relative">
                  <Building className="w-4 h-4 text-[#666] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Nexus Dynamics"
                    className="w-full bg-[#131313] border border-[#2c2c2c] focus:border-[#4d8eff] rounded-xl pl-9 pr-3 py-2 text-xs font-semibold text-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-[#a3a19e]">Work Email</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#666] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="jordan@nexus.io"
                    className="w-full bg-[#131313] border border-[#2c2c2c] focus:border-[#4d8eff] rounded-xl pl-9 pr-3 py-2 text-xs font-semibold text-white focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Section 2: App Usage, Consumption & Habit Dynamics (Watch Hours & Orders) */}
          <section className="bg-[#1c1b1b] rounded-2xl border border-[#282828] overflow-hidden shadow-md">
            <div className="bg-[#222121] px-6 py-3.5 border-b border-[#282828] flex items-center justify-between">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#adc6ff] flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#4d8eff]" />
                <span>Usage &amp; Consumption Dynamics</span>
              </h4>
              <span className="text-[11px] text-[#777]">Engagement Signals</span>
            </div>

            <div className="p-6 space-y-6">
              {/* Watch Hours / Weekly Active Hours Slider */}
              <div className="space-y-2 bg-[#131313] p-4 rounded-xl border border-[#262626]">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Tv className="w-4 h-4 text-[#4d8eff]" />
                    <label className="text-xs font-bold text-white">
                      {appUsageCategory === 'Food & Quick Commerce' ? 'Weekly Active Hours on App' : 'Number of Watch Hours (per week)'}
                    </label>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-base font-black text-[#adc6ff]">{watchHoursPerWeek}</span>
                    <span className="text-xs text-[#777]">hrs/wk</span>
                    <span className={`ml-2 text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                      watchHoursPerWeek < 4
                        ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                        : watchHoursPerWeek >= 20
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                        : 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                    }`}>
                      {watchHoursPerWeek < 4 ? 'At-Risk (<4h)' : watchHoursPerWeek >= 20 ? 'Power User (20h+)' : 'Normal Consumption'}
                    </span>
                  </div>
                </div>

                <input
                  type="range"
                  min="0"
                  max="45"
                  step="0.5"
                  value={watchHoursPerWeek}
                  onChange={(e) => setWatchHoursPerWeek(Number(e.target.value))}
                  className="w-full h-2 bg-[#222] rounded-lg appearance-none cursor-pointer accent-[#4d8eff]"
                />
                <div className="flex justify-between text-[10px] text-[#666] font-semibold">
                  <span>0 hrs (Dormant)</span>
                  <span>10 hrs (Median)</span>
                  <span>20 hrs (Heavy)</span>
                  <span>40+ hrs (Power Streamer)</span>
                </div>
              </div>

              {/* Grid with Orders / Inactivity / Crashes */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Orders / Frequency */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-[#a3a19e] flex items-center gap-1.5">
                    <ShoppingBag className="w-3.5 h-3.5 text-[#666]" />
                    <span>Orders / Sessions (per month)</span>
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={ordersPerMonth}
                    onChange={(e) => setOrdersPerMonth(Number(e.target.value))}
                    className="w-full bg-[#131313] border border-[#2c2c2c] focus:border-[#4d8eff] rounded-xl px-3 py-2 text-xs font-semibold text-white focus:outline-none"
                  />
                  <p className="text-[10px] text-[#666]">Monthly purchase/order frequency</p>
                </div>

                {/* Days Since Last Login */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-[#a3a19e] flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#666]" />
                    <span>Days Since Last Active</span>
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="60"
                    value={lastLoginDaysAgo}
                    onChange={(e) => setLastLoginDaysAgo(Number(e.target.value))}
                    className="w-full bg-[#131313] border border-[#2c2c2c] focus:border-[#4d8eff] rounded-xl px-3 py-2 text-xs font-semibold text-white focus:outline-none"
                  />
                  <p className="text-[10px] text-[#666]">&ge;14 days indicates churn dropoff</p>
                </div>

                {/* App Crashes & Bugs */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-[#a3a19e] flex items-center gap-1.5">
                    <Bug className="w-3.5 h-3.5 text-[#666]" />
                    <span>App Crashes (30d)</span>
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="20"
                    value={appCrashes30d}
                    onChange={(e) => setAppCrashes30d(Number(e.target.value))}
                    className="w-full bg-[#131313] border border-[#2c2c2c] focus:border-[#4d8eff] rounded-xl px-3 py-2 text-xs font-semibold text-white focus:outline-none"
                  />
                  <p className="text-[10px] text-[#666]">Technical friction / bug events</p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 3: Concurrent Multi-Platform Competitor Usage (Cross-Platform Multi-Homing) */}
          <section className="bg-[#1c1b1b] rounded-2xl border border-[#282828] overflow-hidden shadow-md">
            <div className="bg-[#222121] px-6 py-3.5 border-b border-[#282828] flex items-center justify-between">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#adc6ff] flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#4d8eff]" />
                <span>Multi-Platform Ecosystem &amp; Rival Services</span>
              </h4>
              <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                concurrentPlatforms.length >= 3
                  ? 'bg-rose-500/20 text-rose-300'
                  : concurrentPlatforms.length >= 1
                  ? 'bg-amber-500/20 text-amber-300'
                  : 'bg-emerald-500/20 text-emerald-300'
              }`}>
                {concurrentPlatforms.length === 0 ? 'Exclusive User' : `${concurrentPlatforms.length} Rival Platforms`}
              </span>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-white mb-1">
                  How many similar platforms does this person use at the same time?
                </label>
                <p className="text-xs text-[#8e8d8a] leading-relaxed">
                  (e.g., uses Netflix + Prime Video + Disney for streaming, or Swiggy + Zomato + UberEats for food delivery). Multi-homing users split their wallet and switch rapidly when discounts drop.
                </p>
              </div>

              {/* Quick Competitor Selection Chips */}
              <div className="space-y-2">
                <span className="text-[11px] font-bold text-[#a3a19e] uppercase tracking-wider">
                  Popular {appUsageCategory} Competitors:
                </span>
                <div className="flex flex-wrap gap-2">
                  {(COMMON_COMPETITORS_BY_CATEGORY[appUsageCategory] || COMMON_COMPETITORS_BY_CATEGORY['Streaming / OTT']).map((platform) => {
                    const isSelected = concurrentPlatforms.includes(platform);
                    return (
                      <button
                        key={platform}
                        type="button"
                        onClick={() => handleToggleCompetitor(platform)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center gap-1.5 ${
                          isSelected
                            ? 'bg-[#0052cc] border-[#4d8eff] text-white shadow-md shadow-blue-500/20'
                            : 'bg-[#131313] border-[#2c2c2c] text-[#a3a19e] hover:border-[#444] hover:text-white'
                        }`}
                      >
                        {isSelected ? <Check className="w-3.5 h-3.5 text-white" /> : <Plus className="w-3.5 h-3.5 text-[#666]" />}
                        <span>{platform}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Add Custom Competitor Input */}
              <div className="flex gap-2">
                <input
                  type="text"
                  value={customCompetitorInput}
                  onChange={(e) => setCustomCompetitorInput(e.target.value)}
                  placeholder="Add other competitor app (e.g. Swiggy, Zomato, Hulu)..."
                  className="flex-1 bg-[#131313] border border-[#2c2c2c] focus:border-[#4d8eff] rounded-xl px-3 py-2 text-xs font-semibold text-white focus:outline-none"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddCustomCompetitor(e);
                    }
                  }}
                />
                <button
                  type="button"
                  onClick={handleAddCustomCompetitor}
                  className="px-4 py-2 bg-[#252525] hover:bg-[#303030] border border-[#383838] text-white text-xs font-bold rounded-xl transition-colors cursor-pointer"
                >
                  Add
                </button>
              </div>

              {/* Active Selected Platforms List */}
              {concurrentPlatforms.length > 0 && (
                <div className="p-3 bg-[#131313] rounded-xl border border-[#262626] space-y-2">
                  <span className="text-[11px] font-bold text-[#8e8d8a]">
                    Active Competitor Subscriptions ({concurrentPlatforms.length}):
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {concurrentPlatforms.map((platform) => (
                      <span
                        key={platform}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#222121] border border-[#333] text-xs font-bold text-white"
                      >
                        <span>{platform}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveCompetitor(platform)}
                          className="hover:text-rose-400 cursor-pointer ml-1"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Section 4: Customer Sentiment & Price Sensitivity (NPS & Discounts) */}
          <section className="bg-[#1c1b1b] rounded-2xl border border-[#282828] overflow-hidden shadow-md">
            <div className="bg-[#222121] px-6 py-3.5 border-b border-[#282828] flex items-center justify-between">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#adc6ff] flex items-center gap-2">
                <Smile className="w-4 h-4 text-[#4d8eff]" />
                <span>Satisfaction, NPS &amp; Discount Sensitivity</span>
              </h4>
              <span className="text-[11px] text-[#777]">Sentiment Model</span>
            </div>

            <div className="p-6 space-y-6">
              {/* NPS Score (1 to 10) */}
              <div className="space-y-2 bg-[#131313] p-4 rounded-xl border border-[#262626]">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {npsScore <= 6 ? (
                      <Frown className="w-4 h-4 text-rose-400" />
                    ) : npsScore <= 8 ? (
                      <Meh className="w-4 h-4 text-amber-400" />
                    ) : (
                      <Smile className="w-4 h-4 text-emerald-400" />
                    )}
                    <label className="text-xs font-bold text-white">Net Promoter Score (NPS 1 - 10)</label>
                  </div>
                  <span className={`text-xs font-extrabold px-2.5 py-0.5 rounded-full border ${
                    npsScore <= 6
                      ? 'bg-rose-500/20 text-rose-300 border-rose-500/30'
                      : npsScore <= 8
                      ? 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                      : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                  }`}>
                    {npsScore <= 6 ? `Detractor (${npsScore}/10)` : npsScore <= 8 ? `Passive (${npsScore}/10)` : `Promoter (${npsScore}/10)`}
                  </span>
                </div>

                {/* 10 point button bar */}
                <div className="grid grid-cols-10 gap-1.5 pt-1">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setNpsScore(num)}
                      className={`py-2 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                        npsScore === num
                          ? num <= 6
                            ? 'bg-rose-500 text-white shadow-md shadow-rose-500/30'
                            : num <= 8
                            ? 'bg-amber-500 text-black shadow-md shadow-amber-500/30'
                            : 'bg-emerald-500 text-black shadow-md shadow-emerald-500/30'
                          : 'bg-[#1c1c1c] text-[#8e8d8a] hover:bg-[#282828] hover:text-white'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>

              {/* Discount / Coupon Sensitivity */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-[#a3a19e] flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-[#666]" />
                  <span>Discount &amp; Coupon Sensitivity Index</span>
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: 'High', label: 'High (Deals Only)', desc: 'Only buys when discounts & coupons exist' },
                    { id: 'Medium', label: 'Medium (Flexible)', desc: 'Appreciates promos but values service' },
                    { id: 'Low', label: 'Low (Full Price)', desc: 'Brand loyal; insensitive to promotional deals' }
                  ].map((tier) => (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setDiscountSensitivity(tier.id as any)}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                        discountSensitivity === tier.id
                          ? 'bg-[#0052cc]/15 border-[#4d8eff] text-white shadow-sm'
                          : 'bg-[#131313] border-[#2c2c2c] text-[#a3a19e] hover:border-[#444]'
                      }`}
                    >
                      <p className="text-xs font-bold">{tier.label}</p>
                      <p className="text-[10px] text-[#777] mt-0.5">{tier.desc}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Group 5: Demographics & Billing */}
          <section className="bg-[#1c1b1b] rounded-2xl border border-[#282828] overflow-hidden shadow-md">
            <div className="bg-[#222121] px-6 py-3.5 border-b border-[#282828] flex items-center justify-between">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#adc6ff] flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-[#4d8eff]" />
                <span>Billing, Contract &amp; Demographics</span>
              </h4>
              <span className="text-[11px] text-[#777]">Billing Terms</span>
            </div>

            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {/* Gender */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-[#a3a19e]">Gender</label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    className="w-full bg-[#131313] border border-[#2c2c2c] focus:border-[#4d8eff] rounded-xl px-3 py-2 text-xs font-semibold text-white focus:outline-none"
                  >
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                    <option value="Non-binary">Non-binary</option>
                  </select>
                </div>

                {/* Tenure */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-[#a3a19e]">Tenure (months)</label>
                  <input
                    type="number"
                    min="1"
                    max="72"
                    required
                    value={tenureMonths}
                    onChange={(e) => {
                      const t = Number(e.target.value);
                      setTenureMonths(t);
                      setTotalCharges(Number((t * monthlyCharges).toFixed(2)));
                    }}
                    className="w-full bg-[#131313] border border-[#2c2c2c] focus:border-[#4d8eff] rounded-xl px-3 py-2 text-xs font-semibold text-white focus:outline-none"
                  />
                </div>

                {/* Contract Type */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-[#a3a19e]">Contract Type</label>
                  <select
                    value={contractType}
                    onChange={(e) => setContractType(e.target.value as any)}
                    className="w-full bg-[#131313] border border-[#2c2c2c] focus:border-[#4d8eff] rounded-xl px-3 py-2 text-xs font-semibold text-white focus:outline-none"
                  >
                    <option value="Month-to-month">Month-to-month</option>
                    <option value="One year">One year</option>
                    <option value="Two year">Two year</option>
                  </select>
                </div>

                {/* Monthly Charges */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-[#a3a19e]">Monthly Charges ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    min="10"
                    max="300"
                    required
                    value={monthlyCharges}
                    onChange={(e) => {
                      const m = Number(e.target.value);
                      setMonthlyCharges(m);
                      setTotalCharges(Number((m * tenureMonths).toFixed(2)));
                    }}
                    className="w-full bg-[#131313] border border-[#2c2c2c] focus:border-[#4d8eff] rounded-xl px-3 py-2 text-xs font-semibold text-white focus:outline-none"
                  />
                </div>

                {/* Total Charges */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-[#a3a19e]">Total Charges ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={totalCharges}
                    onChange={(e) => setTotalCharges(Number(e.target.value))}
                    className="w-full bg-[#131313] border border-[#2c2c2c] focus:border-[#4d8eff] rounded-xl px-3 py-2 text-xs font-semibold text-white focus:outline-none"
                  />
                </div>

                {/* Payment Method */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-[#a3a19e]">Payment Method</label>
                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value as any)}
                    className="w-full bg-[#131313] border border-[#2c2c2c] focus:border-[#4d8eff] rounded-xl px-3 py-2 text-xs font-semibold text-white focus:outline-none"
                  >
                    <option value="Electronic check">Electronic check</option>
                    <option value="Mailed check">Mailed check</option>
                    <option value="Bank transfer (auto)">Bank transfer (auto)</option>
                    <option value="Credit card (auto)">Credit card (auto)</option>
                  </select>
                </div>
              </div>

              {/* Checkboxes Row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
                <label className="flex items-center gap-2.5 cursor-pointer bg-[#131313] p-3 rounded-xl border border-[#262626]">
                  <input
                    type="checkbox"
                    checked={seniorCitizen}
                    onChange={(e) => setSeniorCitizen(e.target.checked)}
                    className="w-4 h-4 accent-[#4d8eff] cursor-pointer rounded"
                  />
                  <span className="text-xs font-bold text-white">Senior Citizen</span>
                </label>

                <label className="flex items-center gap-2.5 cursor-pointer bg-[#131313] p-3 rounded-xl border border-[#262626]">
                  <input
                    type="checkbox"
                    checked={partner}
                    onChange={(e) => setPartner(e.target.checked)}
                    className="w-4 h-4 accent-[#4d8eff] cursor-pointer rounded"
                  />
                  <span className="text-xs font-bold text-white">Partner</span>
                </label>

                <label className="flex items-center gap-2.5 cursor-pointer bg-[#131313] p-3 rounded-xl border border-[#262626]">
                  <input
                    type="checkbox"
                    checked={dependents}
                    onChange={(e) => setDependents(e.target.checked)}
                    className="w-4 h-4 accent-[#4d8eff] cursor-pointer rounded"
                  />
                  <span className="text-xs font-bold text-white">Dependents</span>
                </label>

                <label className="flex items-center gap-2.5 cursor-pointer bg-[#131313] p-3 rounded-xl border border-[#262626]">
                  <input
                    type="checkbox"
                    checked={paperlessBilling}
                    onChange={(e) => setPaperlessBilling(e.target.checked)}
                    className="w-4 h-4 accent-[#4d8eff] cursor-pointer rounded"
                  />
                  <span className="text-xs font-bold text-white">Paperless Billing</span>
                </label>
              </div>
            </div>
          </section>

          {/* Group 6: Service Subscription & Add-ons */}
          <section className="bg-[#1c1b1b] rounded-2xl border border-[#282828] overflow-hidden shadow-md">
            <div className="bg-[#222121] px-6 py-3.5 border-b border-[#282828] flex items-center justify-between">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#adc6ff] flex items-center gap-2">
                <Wifi className="w-4 h-4 text-[#4d8eff]" />
                <span>Service Subscription &amp; Add-ons</span>
              </h4>
              <span className="text-[11px] text-[#777]">Ecosystem Features</span>
            </div>

            <div className="p-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="flex items-center justify-between bg-[#131313] p-3 rounded-xl border border-[#262626]">
                  <div>
                    <span className="text-xs font-bold text-white block">Tech Support</span>
                    <span className="text-[10px] text-[#777]">Dedicated hotline</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={techSupport}
                    onChange={(e) => setTechSupport(e.target.checked)}
                    className="w-4 h-4 accent-[#4d8eff] cursor-pointer rounded"
                  />
                </div>

                <div className="flex items-center justify-between bg-[#131313] p-3 rounded-xl border border-[#262626]">
                  <div>
                    <span className="text-xs font-bold text-white block">Online Security</span>
                    <span className="text-[10px] text-[#777]">Anti-virus / firewall</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={onlineSecurity}
                    onChange={(e) => setOnlineSecurity(e.target.checked)}
                    className="w-4 h-4 accent-[#4d8eff] cursor-pointer rounded"
                  />
                </div>

                <div className="flex items-center justify-between bg-[#131313] p-3 rounded-xl border border-[#262626]">
                  <div>
                    <span className="text-xs font-bold text-white block">Cloud Backup</span>
                    <span className="text-[10px] text-[#777]">Unlimited cloud sync</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={onlineBackup}
                    onChange={(e) => setOnlineBackup(e.target.checked)}
                    className="w-4 h-4 accent-[#4d8eff] cursor-pointer rounded"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={handleClearForm}
              className="px-5 py-2.5 border border-[#333] text-[#a3a19e] hover:text-white hover:bg-[#252525] rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center gap-2"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Clear Form</span>
            </button>

            <button
              type="submit"
              disabled={isCalculating}
              className="px-7 py-2.5 bg-gradient-to-r from-[#0052cc] via-[#3b82f6] to-[#4d8eff] hover:brightness-110 text-white rounded-xl text-xs font-extrabold transition-all flex items-center gap-2 shadow-lg shadow-blue-500/25 cursor-pointer disabled:opacity-50"
            >
              {isCalculating ? (
                <>
                  <Sparkles className="w-4 h-4 animate-spin" />
                  <span>Evaluating Risk Model...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Generate Prediction</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* Right Column: Instant Prediction Evaluation Result Card (4 cols) */}
        <div className="lg:col-span-4 space-y-5">
          {predictionResult ? (
            <div className="bg-[#1c1b1b] border border-[#2d2d2d] rounded-2xl p-6 space-y-6 shadow-2xl relative overflow-hidden animate-fadeIn">
              {/* Top Accent Gradient */}
              <div className={`absolute top-0 left-0 right-0 h-1.5 ${
                predictionResult.customer.riskLevel === 'High'
                  ? 'bg-gradient-to-r from-rose-500 to-amber-500'
                  : predictionResult.customer.riskLevel === 'Medium'
                  ? 'bg-gradient-to-r from-amber-500 to-blue-500'
                  : 'bg-gradient-to-r from-emerald-500 to-teal-400'
              }`}></div>

              {/* Result Header */}
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#8e8d8a]">AI Prediction Result</span>
                  <h3 className="text-base font-extrabold text-white mt-0.5">{predictionResult.customer.name}</h3>
                  <p className="text-[11px] text-[#777]">{predictionResult.customer.company}</p>
                </div>

                <span className={`px-3 py-1 rounded-full text-xs font-extrabold border ${
                  predictionResult.customer.riskLevel === 'High'
                    ? 'bg-rose-500/20 text-rose-300 border-rose-500/30'
                    : predictionResult.customer.riskLevel === 'Medium'
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                    : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                }`}>
                  {predictionResult.customer.riskLevel} Risk
                </span>
              </div>

              {/* Churn Probability Dial / Meter */}
              <div className="p-4 rounded-xl bg-[#131313] border border-[#262626] text-center space-y-2">
                <p className="text-[11px] font-bold text-[#8e8d8a] uppercase tracking-wider">Calculated Churn Probability</p>
                <div className="flex items-center justify-center gap-2">
                  <span className={`text-4xl font-black ${
                    predictionResult.customer.riskLevel === 'High'
                      ? 'text-rose-400'
                      : predictionResult.customer.riskLevel === 'Medium'
                      ? 'text-amber-400'
                      : 'text-emerald-400'
                  }`}>
                    {predictionResult.customer.churnProb}%
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="w-full h-2 rounded-full bg-[#222] overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      predictionResult.customer.riskLevel === 'High'
                        ? 'bg-gradient-to-r from-amber-500 to-rose-500'
                        : predictionResult.customer.riskLevel === 'Medium'
                        ? 'bg-gradient-to-r from-blue-500 to-amber-500'
                        : 'bg-gradient-to-r from-teal-500 to-emerald-400'
                    }`}
                    style={{ width: `${predictionResult.customer.churnProb}%` }}
                  ></div>
                </div>

                <div className="flex items-center justify-between text-[10px] text-[#777] font-semibold pt-1">
                  <span>Watch Time: {predictionResult.customer.watchHoursPerWeek ?? watchHoursPerWeek} hrs/wk</span>
                  <span>Rivals: {predictionResult.customer.concurrentPlatforms?.length || 0} apps</span>
                </div>
              </div>

              {/* Top Drivers (SHAP) */}
              <div className="space-y-2.5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#a3a19e]">Key Risk Drivers (SHAP)</p>
                <div className="space-y-2">
                  {predictionResult.customer.shapFactors.slice(0, 4).map((factor, idx) => (
                    <div key={idx} className="p-2.5 rounded-xl bg-[#222121] border border-[#282828] flex items-center justify-between text-xs">
                      <div className="truncate mr-2">
                        <p className="font-bold text-white truncate">{factor.name}</p>
                        <p className="text-[10px] text-[#8e8d8a] truncate">{factor.detail}</p>
                      </div>
                      <span className={`px-2 py-0.5 rounded-md font-extrabold text-[10px] shrink-0 ${
                        factor.impact > 0
                          ? 'bg-rose-500/20 text-rose-300'
                          : 'bg-emerald-500/20 text-emerald-300'
                      }`}>
                        {factor.impact > 0 ? `+${(factor.impact * 100).toFixed(0)}%` : `${(factor.impact * 100).toFixed(0)}%`}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* AI Recommended Retention Action */}
              <div className="p-3.5 rounded-xl bg-[#1e2a3b] border border-[#2d4366] space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#60a5fa]">
                  <Sparkles className="w-3.5 h-3.5 text-[#6ffbbe]" />
                  <span>Recommended Retention Action</span>
                </div>
                <p className="text-xs font-extrabold text-white">
                  {predictionResult.customer.recommendedAction}
                </p>
                {predictionResult.customer.aiNotes && (
                  <p className="text-[11px] text-[#adc6ff] leading-relaxed italic">
                    {predictionResult.customer.aiNotes}
                  </p>
                )}
              </div>

              {/* Result Actions */}
              <div className="space-y-2 pt-2 border-t border-[#262626]">
                <button
                  type="button"
                  onClick={() => {
                    onSaveCustomer(predictionResult.customer);
                    onSelectCustomer(predictionResult.customer);
                    setActiveTab('customers');
                  }}
                  className="w-full py-2.5 rounded-xl bg-[#252525] hover:bg-[#303030] text-white text-xs font-bold border border-[#353535] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Save to Customer Directory</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onSaveCustomer(predictionResult.customer);
                    onSelectCustomer(predictionResult.customer);
                    setActiveTab('recommendations');
                  }}
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#0052cc] to-[#3b82f6] hover:brightness-110 text-white text-xs font-extrabold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
                >
                  <span>Draft AI Retention Message</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onSaveCustomer(predictionResult.customer);
                    onSelectCustomer(predictionResult.customer);
                    setActiveTab('explainability');
                  }}
                  className="w-full py-2 rounded-xl text-[11px] font-bold text-[#a3a19e] hover:text-white hover:bg-[#202020] transition-colors"
                >
                  View Full SHAP Explainability Graph &rarr;
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-[#1c1b1b] border border-[#282828] rounded-2xl p-8 text-center space-y-4 shadow-sm">
              <div className="w-14 h-14 rounded-2xl bg-blue-500/10 text-[#4d8eff] flex items-center justify-center mx-auto">
                <BrainCircuit className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">No Prediction Generated Yet</h3>
                <p className="text-xs text-[#8e8d8a] mt-1 leading-relaxed">
                  Fill in the customer attributes, watch hours, and competitor usage or choose a sample preset, then click <strong className="text-white">&quot;Generate Prediction&quot;</strong> to run the ML churn risk model.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-[#161616] border border-[#262626] text-left text-[11px] text-[#777] space-y-1.5">
                <p className="font-bold text-[#aaa]">Supported ML Factors:</p>
                <p>&bull; Watch hours &amp; active session cadence</p>
                <p>&bull; Concurrent competitor multi-homing</p>
                <p>&bull; Net Promoter Score (NPS) sentiment</p>
                <p>&bull; Technical bugs &amp; app crashes</p>
                <p>&bull; Contract tenure &amp; payment method scoring</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
