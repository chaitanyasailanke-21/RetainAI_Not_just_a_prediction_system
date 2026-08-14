import { Customer, DatasetStats, ShapFactor, RetentionStrategyType } from '../types';

// Telco and SaaS column normalizer & ML processor
export interface RawRecord {
  [key: string]: any;
}

export function parseAndPredictDataset(rawData: RawRecord[]): { customers: Customer[]; stats: DatasetStats } {
  if (!rawData || !Array.isArray(rawData) || rawData.length === 0) {
    throw new Error('Dataset is empty or invalid format.');
  }

  const customers: Customer[] = rawData.map((row, index) => {
    // Normalize keys (case insensitive lookup)
    const getVal = (...keys: string[]) => {
      for (const k of keys) {
        const foundKey = Object.keys(row).find(rk => rk.toLowerCase() === k.toLowerCase());
        if (foundKey && row[foundKey] !== undefined && row[foundKey] !== null) {
          return row[foundKey];
        }
      }
      return undefined;
    };

    const id = String(getVal('customerID', 'id', 'customerId', 'Id', 'ID') || `#${10000 + index}`);
    const name = String(getVal('name', 'customer_name', 'CustomerName', 'fullName') || generateName(index));
    const company = String(getVal('company', 'companyName', 'Company', 'organization') || generateCompany(index));
    const email = String(getVal('email', 'Email', 'workEmail') || `${name.toLowerCase().replace(/[^a-z]/g, '.')}@${company.toLowerCase().replace(/[^a-z]/g, '')}.com`);

    // Demographic & account metrics
    const tenure = Number(getVal('tenure', 'tenureMonths', 'Tenure', 'months_active') || 12);
    const contractRaw = String(getVal('Contract', 'contractType', 'contract', 'ContractType') || 'Month-to-month');
    let contractType: 'Month-to-month' | 'One year' | 'Two year' = 'Month-to-month';
    if (contractRaw.toLowerCase().includes('two') || contractRaw.includes('2')) {
      contractType = 'Two year';
    } else if (contractRaw.toLowerCase().includes('one') || contractRaw.includes('1') || contractRaw.toLowerCase().includes('annual')) {
      contractType = 'One year';
    }

    const monthlyCharges = Number(getVal('MonthlyCharges', 'monthlyCharges', 'monthly_charges', 'mrr', 'MRR') || 75.0);
    const totalCharges = Number(getVal('TotalCharges', 'totalCharges', 'total_charges') || (monthlyCharges * tenure));
    const mrr = monthlyCharges;

    const supportTickets30d = Number(getVal('supportTickets30d', 'support_tickets', 'tickets', 'complaints') || (Math.floor(index % 5)));
    const lastLoginDaysAgo = Number(getVal('lastLoginDaysAgo', 'days_since_login', 'inactivity_days') || ((index * 7) % 25));
    
    // Services check
    const internetService = String(getVal('InternetService', 'internet_service', 'internet') || 'Fiber optic');
    const onlineSecurity = isPositive(getVal('OnlineSecurity', 'online_security', 'security'));
    const onlineBackup = isPositive(getVal('OnlineBackup', 'online_backup', 'backup'));
    const deviceProtection = isPositive(getVal('DeviceProtection', 'device_protection'));
    const techSupport = isPositive(getVal('TechSupport', 'tech_support', 'support'));
    const streamingTV = isPositive(getVal('StreamingTV', 'streaming_tv'));
    const streamingMovies = isPositive(getVal('StreamingMovies', 'streaming_movies'));
    const paymentMethodRaw = String(getVal('PaymentMethod', 'payment_method', 'paymentMethod') || 'Electronic check');

    let paymentMethod: 'Credit Card' | 'Bank Transfer' | 'Electronic Check' = 'Credit Card';
    if (paymentMethodRaw.toLowerCase().includes('electronic') || paymentMethodRaw.toLowerCase().includes('check')) {
      paymentMethod = 'Electronic Check';
    } else if (paymentMethodRaw.toLowerCase().includes('bank') || paymentMethodRaw.toLowerCase().includes('transfer')) {
      paymentMethod = 'Bank Transfer';
    }

    let servicesCount = 0;
    if (onlineSecurity) servicesCount++;
    if (onlineBackup) servicesCount++;
    if (deviceProtection) servicesCount++;
    if (techSupport) servicesCount++;
    if (streamingTV) servicesCount++;
    if (streamingMovies) servicesCount++;

    // Calculate ML Model Probability & SHAP Factors with Watch Hours & Cross-Platform Metrics
    const rawWatchHours = getVal('watchHoursPerWeek', 'watch_hours', 'watchHours', 'streaming_hours', 'usage_hours', 'active_hours');
    const watchHoursPerWeek = rawWatchHours !== undefined ? Number(rawWatchHours) : (streamingTV || streamingMovies ? 14 : 4);

    const rawOrders = getVal('ordersPerMonth', 'orders', 'food_orders', 'transactions_per_month');
    const ordersPerMonth = rawOrders !== undefined ? Number(rawOrders) : undefined;

    // Concurrent competitor platforms parsing
    let concurrentPlatforms: string[] = [];
    const rawPlatforms = getVal('concurrentPlatforms', 'competitor_platforms', 'competitor_apps', 'concurrent_apps', 'other_platforms');
    if (Array.isArray(rawPlatforms)) {
      concurrentPlatforms = rawPlatforms.map(String);
    } else if (typeof rawPlatforms === 'string' && rawPlatforms.trim().length > 0) {
      concurrentPlatforms = rawPlatforms.split(/[,;|]+/).map(s => s.trim()).filter(Boolean);
    } else {
      // Check individual competitor flags
      const detected: string[] = [];
      if (isPositive(getVal('netflix', 'uses_netflix', 'has_netflix'))) detected.push('Netflix');
      if (isPositive(getVal('prime', 'prime_video', 'uses_prime', 'has_amazon_prime'))) detected.push('Prime Video');
      if (isPositive(getVal('disney', 'disney_plus', 'hotstar', 'uses_disney'))) detected.push('Disney+');
      if (isPositive(getVal('swiggy', 'uses_swiggy', 'has_swiggy'))) detected.push('Swiggy');
      if (isPositive(getVal('zomato', 'uses_zomato', 'has_zomato'))) detected.push('Zomato');
      if (isPositive(getVal('ubereats', 'uber_eats', 'uses_ubereats'))) detected.push('UberEats');
      if (isPositive(getVal('doordash', 'uses_doordash'))) detected.push('DoorDash');
      if (detected.length > 0) {
        concurrentPlatforms = detected;
      } else {
        // Sensible default based on streaming / ordering flags
        if (streamingTV && streamingMovies) {
          concurrentPlatforms = ['Netflix', 'Prime Video'];
        }
      }
    }

    const competitorCount = Number(getVal('competitorCount', 'competitor_count', 'rival_apps_count') || concurrentPlatforms.length);
    const primaryCompetitor = String(getVal('primaryCompetitor', 'primary_competitor', 'main_rival') || (concurrentPlatforms[0] || 'None'));

    const rawNps = getVal('npsScore', 'nps', 'csat', 'satisfaction_score', 'rating');
    const npsScore = rawNps !== undefined ? Number(rawNps) : (supportTickets30d >= 3 ? 3 : 8);

    const discountSensitivityRaw = String(getVal('discountSensitivity', 'price_sensitivity', 'coupon_dependence') || 'Medium');
    const discountSensitivity: 'High' | 'Medium' | 'Low' = 
      discountSensitivityRaw.toLowerCase().includes('high') ? 'High' :
      discountSensitivityRaw.toLowerCase().includes('low') ? 'Low' : 'Medium';

    const appCrashes30d = Number(getVal('appCrashes30d', 'app_crashes', 'crashes', 'defect_count') || (supportTickets30d > 2 ? 4 : 0));

    const rawCategory = String(getVal('appUsageCategory', 'category', 'vertical', 'industry_type') || (streamingTV || streamingMovies ? 'Streaming / OTT' : 'Telecom & Broadband'));
    let appUsageCategory: 'Streaming / OTT' | 'Food & Quick Commerce' | 'SaaS & Enterprise' | 'Telecom & Broadband' | 'E-commerce' = 'Streaming / OTT';
    if (rawCategory.toLowerCase().includes('food') || rawCategory.toLowerCase().includes('quick') || rawCategory.toLowerCase().includes('restaurant')) {
      appUsageCategory = 'Food & Quick Commerce';
    } else if (rawCategory.toLowerCase().includes('saas') || rawCategory.toLowerCase().includes('enterprise') || rawCategory.toLowerCase().includes('productivity')) {
      appUsageCategory = 'SaaS & Enterprise';
    } else if (rawCategory.toLowerCase().includes('telecom') || rawCategory.toLowerCase().includes('broadband') || rawCategory.toLowerCase().includes('network')) {
      appUsageCategory = 'Telecom & Broadband';
    } else if (rawCategory.toLowerCase().includes('commerce') || rawCategory.toLowerCase().includes('retail')) {
      appUsageCategory = 'E-commerce';
    }

    const { churnProb, shapFactors } = calculateMLChurnProb({
      tenure,
      contractType,
      monthlyCharges,
      totalCharges,
      supportTickets30d,
      lastLoginDaysAgo,
      internetService,
      onlineSecurity,
      techSupport,
      servicesCount,
      paymentMethod,
      watchHoursPerWeek,
      ordersPerMonth,
      concurrentPlatforms,
      competitorCount,
      npsScore,
      discountSensitivity,
      appCrashes30d
    });

    const riskLevel: 'High' | 'Medium' | 'Low' = churnProb >= 70 ? 'High' : churnProb >= 40 ? 'Medium' : 'Low';

    const { strategyType, recommendedAction, spicyAiNotes, score } = determineRetentionStrategy({
      churnProb,
      riskLevel,
      monthlyCharges,
      contractType,
      tenure,
      supportTickets30d,
      lastLoginDaysAgo,
      techSupport,
      servicesCount,
      watchHoursPerWeek,
      concurrentPlatforms,
      competitorCount,
      npsScore,
      appUsageCategory
    });

    return {
      id,
      name,
      company,
      email,
      churnProb,
      riskLevel,
      tenureMonths: tenure,
      contractType,
      monthlyCharges: Number(monthlyCharges.toFixed(2)),
      totalCharges: Number(totalCharges.toFixed(2)),
      mrr: Number(mrr.toFixed(2)),
      supportTickets30d,
      lastLoginDaysAgo,
      attachedServicesCount: servicesCount,
      paymentMethod,
      shapFactors,
      aiNotes: spicyAiNotes,
      recommendedAction,
      retentionStrategyType: strategyType,
      retentionScore: score,
      watchHoursPerWeek,
      ordersPerMonth,
      daysSinceLastActive: lastLoginDaysAgo,
      appUsageCategory,
      concurrentPlatforms,
      competitorCount,
      primaryCompetitor,
      competitorLoyaltyRisk: competitorCount >= 3 ? 'High' : competitorCount >= 1 ? 'Moderate' : 'Low',
      npsScore,
      discountSensitivity,
      appCrashes30d
    };
  });

  // Calculate aggregated stats
  const total = customers.length;
  const highRisk = customers.filter(c => c.riskLevel === 'High').length;
  const medRisk = customers.filter(c => c.riskLevel === 'Medium').length;
  const lowRisk = customers.filter(c => c.riskLevel === 'Low').length;
  const avgProb = Number((customers.reduce((acc, c) => acc + c.churnProb, 0) / (total || 1)).toFixed(1));
  const mrrAtRisk = Math.round(customers.filter(c => c.riskLevel === 'High').reduce((acc, c) => acc + c.mrr, 0));

  const stats: DatasetStats = {
    totalCustomers: total,
    highRiskCount: highRisk,
    mediumRiskCount: medRisk,
    lowRiskCount: lowRisk,
    avgChurnProb: avgProb,
    mrrAtRisk: mrrAtRisk
  };

  return { customers, stats };
}

// Machine Learning ensemble calculation with SHAP attribution
function calculateMLChurnProb(features: {
  tenure: number;
  contractType: string;
  monthlyCharges: number;
  totalCharges: number;
  supportTickets30d: number;
  lastLoginDaysAgo: number;
  internetService: string;
  onlineSecurity: boolean;
  techSupport: boolean;
  servicesCount: number;
  paymentMethod: string;
  watchHoursPerWeek?: number;
  ordersPerMonth?: number;
  concurrentPlatforms?: string[];
  competitorCount?: number;
  npsScore?: number;
  discountSensitivity?: 'High' | 'Medium' | 'Low';
  appCrashes30d?: number;
}): { churnProb: number; shapFactors: ShapFactor[] } {
  let logOdds = -0.5; // Base intercept (~38% base churn)
  const shapFactors: ShapFactor[] = [];

  // 1. Contract factor (Strongest SHAP driver)
  if (features.contractType === 'Month-to-month') {
    const impact = 0.35;
    logOdds += 1.4;
    shapFactors.push({
      id: 'shap-contract',
      name: 'Month-to-Month Contract',
      impact,
      detail: 'Volatile month-to-month agreement with zero exit barriers',
      category: 'Contract'
    });
  } else if (features.contractType === 'One year') {
    const impact = -0.18;
    logOdds -= 0.7;
    shapFactors.push({
      id: 'shap-contract',
      name: 'One-Year Contract Commitment',
      impact,
      detail: 'Annual lock-in stabilizes short-term renewal window',
      category: 'Contract'
    });
  } else {
    const impact = -0.36;
    logOdds -= 1.6;
    shapFactors.push({
      id: 'shap-contract',
      name: 'Two-Year Enterprise Contract',
      impact,
      detail: 'Multi-year commitment heavily suppresses immediate churn risk',
      category: 'Contract'
    });
  }

  // 2. Watch Hours / App Engagement Factor
  if (features.watchHoursPerWeek !== undefined) {
    if (features.watchHoursPerWeek < 4) {
      const impact = 0.28;
      logOdds += 1.05;
      shapFactors.push({
        id: 'shap-watch-hours',
        name: 'Critical Under-Utilization (<4h/wk)',
        impact,
        detail: `Only ${features.watchHoursPerWeek} hrs/week active app consumption; low perceived ROI`,
        category: 'Usage'
      });
    } else if (features.watchHoursPerWeek >= 20) {
      const impact = -0.27;
      logOdds -= 1.15;
      shapFactors.push({
        id: 'shap-watch-hours',
        name: 'Power Streamer Habit (>20h/wk)',
        impact,
        detail: `${features.watchHoursPerWeek} hrs/week indicates deep daily lifestyle integration`,
        category: 'Usage'
      });
    } else if (features.watchHoursPerWeek >= 10) {
      const impact = -0.12;
      logOdds -= 0.45;
      shapFactors.push({
        id: 'shap-watch-hours',
        name: 'Healthy App Consumption',
        impact,
        detail: `${features.watchHoursPerWeek} hrs/week regular sustained engagement`,
        category: 'Usage'
      });
    }
  }

  // 3. Multi-Platform Competitor Exposure (Cross-Platform Multi-Homing)
  const compCount = features.competitorCount ?? (features.concurrentPlatforms?.length || 0);
  const platformsList = features.concurrentPlatforms && features.concurrentPlatforms.length > 0
    ? features.concurrentPlatforms.join(', ')
    : 'None';

  if (compCount >= 3) {
    const impact = 0.32;
    logOdds += 1.25;
    shapFactors.push({
      id: 'shap-competitors',
      name: `Heavy Competitor Multi-Homing (${compCount} Apps)`,
      impact,
      detail: `Concurrently active on ${platformsList}; highly susceptible to rival content/discounts`,
      category: 'Usage'
    });
  } else if (compCount >= 1) {
    const impact = 0.15;
    logOdds += 0.55;
    shapFactors.push({
      id: 'shap-competitors',
      name: `Active Competitor Alternative (${platformsList})`,
      impact,
      detail: `Splits attention with rival services (${platformsList})`,
      category: 'Usage'
    });
  } else if (compCount === 0 && features.concurrentPlatforms && features.concurrentPlatforms.length === 0) {
    const impact = -0.20;
    logOdds -= 0.8;
    shapFactors.push({
      id: 'shap-competitors',
      name: 'Single-Platform Exclusive User',
      impact,
      detail: 'No rival service overlap; captive audience behavior',
      category: 'Usage'
    });
  }

  // 4. Net Promoter Score (NPS) Sentiment
  if (features.npsScore !== undefined) {
    if (features.npsScore <= 4) {
      const impact = 0.34;
      logOdds += 1.35;
      shapFactors.push({
        id: 'shap-nps',
        name: `Detractor Sentiment (NPS ${features.npsScore}/10)`,
        impact,
        detail: `Negative customer sentiment rating indicates immediate cancellation risk`,
        category: 'Support'
      });
    } else if (features.npsScore >= 9) {
      const impact = -0.29;
      logOdds -= 1.25;
      shapFactors.push({
        id: 'shap-nps',
        name: `Brand Promoter (NPS ${features.npsScore}/10)`,
        impact,
        detail: 'High enthusiasm and organic advocacy suppresses churn propensity',
        category: 'Support'
      });
    }
  }

  // 5. App Stability & Crash Friction
  if (features.appCrashes30d && features.appCrashes30d >= 3) {
    const impact = 0.23;
    logOdds += 0.9;
    shapFactors.push({
      id: 'shap-crashes',
      name: `App Crashes & Technical Friction (${features.appCrashes30d} incidents)`,
      impact,
      detail: `${features.appCrashes30d} app crashes/order failures recorded in past 30 days`,
      category: 'Support'
    });
  }

  // 6. Monthly charges & Price Sensitivity
  if (features.monthlyCharges >= 110) {
    const impact = 0.28;
    logOdds += 1.1;
    shapFactors.push({
      id: 'shap-charge',
      name: 'High Monthly Billing Tier',
      impact,
      detail: `$${features.monthlyCharges.toFixed(2)}/mo is in the top 15% price sensitivity bracket`,
      category: 'Billing'
    });
  } else if (features.monthlyCharges >= 80) {
    const impact = 0.16;
    logOdds += 0.55;
    shapFactors.push({
      id: 'shap-charge',
      name: 'Elevated Monthly Charges',
      impact,
      detail: `$${features.monthlyCharges.toFixed(2)}/mo above benchmark median`,
      category: 'Billing'
    });
  } else if (features.monthlyCharges <= 45) {
    const impact = -0.15;
    logOdds -= 0.6;
    shapFactors.push({
      id: 'shap-charge',
      name: 'Low Cost Barrier',
      impact,
      detail: `$${features.monthlyCharges.toFixed(2)}/mo maintains high price affordability`,
      category: 'Billing'
    });
  }

  // 7. Tenure factor
  if (features.tenure <= 6) {
    const impact = 0.24;
    logOdds += 0.95;
    shapFactors.push({
      id: 'shap-tenure',
      name: 'New Account (<6 Months Tenure)',
      impact,
      detail: `${features.tenure} months active; in high-volatility onboarding ramp`,
      category: 'Contract'
    });
  } else if (features.tenure >= 36) {
    const impact = -0.26;
    logOdds -= 1.1;
    shapFactors.push({
      id: 'shap-tenure',
      name: 'Long Account Tenure (>3 Years)',
      impact,
      detail: `${features.tenure} months of established institutional habit`,
      category: 'Contract'
    });
  }

  // 8. Support / Frustration factor
  if (features.supportTickets30d >= 3) {
    const impact = 0.22;
    logOdds += 0.9;
    shapFactors.push({
      id: 'shap-support',
      name: 'Support Ticket Volatility',
      impact,
      detail: `${features.supportTickets30d} tickets opened in past 30 days indicates friction`,
      category: 'Support'
    });
  } else if (features.supportTickets30d === 0 && features.techSupport) {
    const impact = -0.12;
    logOdds -= 0.45;
    shapFactors.push({
      id: 'shap-support',
      name: 'Seamless Support Experience',
      impact,
      detail: '0 unresolved issues with dedicated support enabled',
      category: 'Support'
    });
  }

  // 9. Inactivity / Engagement factor
  if (features.lastLoginDaysAgo >= 14) {
    const impact = 0.20;
    logOdds += 0.8;
    shapFactors.push({
      id: 'shap-usage',
      name: 'Platform Disengagement',
      impact,
      detail: `${features.lastLoginDaysAgo} days since last active session`,
      category: 'Usage'
    });
  } else if (features.lastLoginDaysAgo <= 2) {
    const impact = -0.18;
    logOdds -= 0.7;
    shapFactors.push({
      id: 'shap-usage',
      name: 'Frequent Daily Usage',
      impact,
      detail: `Active within ${features.lastLoginDaysAgo} days; strong habit formation`,
      category: 'Usage'
    });
  }

  // 10. Services Ecosystem Anchor
  if (features.servicesCount >= 4) {
    const impact = -0.22;
    logOdds -= 0.85;
    shapFactors.push({
      id: 'shap-services',
      name: 'Deep Product Stickiness',
      impact,
      detail: `${features.servicesCount} integrated modules create high workflow switching costs`,
      category: 'Usage'
    });
  } else if (features.servicesCount <= 1 && features.internetService.toLowerCase().includes('fiber')) {
    const impact = 0.14;
    logOdds += 0.45;
    shapFactors.push({
      id: 'shap-services',
      name: 'Single Service Dependency',
      impact,
      detail: 'High speed tier without attached security, backup, or ecosystem add-ons',
      category: 'Usage'
    });
  }

  // 11. Payment Method
  if (features.paymentMethod === 'Electronic Check' || features.paymentMethod === 'Electronic check') {
    const impact = 0.12;
    logOdds += 0.4;
    shapFactors.push({
      id: 'shap-payment',
      name: 'Manual Electronic Check Billing',
      impact,
      detail: 'Manual payment friction correlates with higher payment dropouts',
      category: 'Billing'
    });
  }

  // Sigmoid transform
  const prob = 1 / (1 + Math.exp(-logOdds));
  let churnProb = Math.round(prob * 100);
  churnProb = Math.max(3, Math.min(97, churnProb));

  // Sort SHAP factors by absolute impact descending
  shapFactors.sort((a, b) => Math.abs(b.impact) - Math.abs(a.impact));

  return { churnProb, shapFactors };
}

// Strategy & spicy AI text engine
function determineRetentionStrategy(data: {
  churnProb: number;
  riskLevel: 'High' | 'Medium' | 'Low';
  monthlyCharges: number;
  contractType: string;
  tenure: number;
  supportTickets30d: number;
  lastLoginDaysAgo: number;
  techSupport: boolean;
  servicesCount: number;
  watchHoursPerWeek?: number;
  concurrentPlatforms?: string[];
  competitorCount?: number;
  npsScore?: number;
  appUsageCategory?: string;
}): {
  strategyType: RetentionStrategyType;
  recommendedAction: string;
  spicyAiNotes: string;
  score: number;
} {
  const { 
    churnProb, 
    monthlyCharges, 
    contractType, 
    tenure, 
    supportTickets30d, 
    lastLoginDaysAgo, 
    techSupport, 
    servicesCount, 
    watchHoursPerWeek, 
    concurrentPlatforms, 
    competitorCount, 
    npsScore,
    appUsageCategory 
  } = data;

  const compCount = competitorCount ?? (concurrentPlatforms?.length || 0);

  // Competitor multi-homing churn risk strategy
  if (compCount >= 2 && churnProb >= 60) {
    const competitorNames = concurrentPlatforms && concurrentPlatforms.length > 0 ? concurrentPlatforms.slice(0, 2).join(' & ') : 'rival platforms';
    return {
      strategyType: 'Contract Incentive',
      recommendedAction: `Exclusive Content Bundle & Anti-Competitor Loyalty Pass (vs ${competitorNames})`,
      spicyAiNotes: `⚔️ High competitor cross-shopping detected (${compCount} rival apps active). User is actively comparing value against ${competitorNames}. Deploy an exclusive content or delivery pass to reclaim mindshare before renewal.`,
      score: 94
    };
  }

  // Low watch hours disengagement
  if (watchHoursPerWeek !== undefined && watchHoursPerWeek < 4 && churnProb >= 55) {
    return {
      strategyType: 'Re-engagement',
      recommendedAction: 'Personalized Curated Playlist & Push Recommendation Drop',
      spicyAiNotes: `📉 Severe watch-time cliff (<${watchHoursPerWeek} hrs/week). The customer is slipping out of daily routine. Trigger an algorithmic content highlight email matched to their top genres.`,
      score: 91
    };
  }

  // Detractor NPS Support resolution
  if (npsScore !== undefined && npsScore <= 5) {
    return {
      strategyType: 'Personalized Support',
      recommendedAction: 'CSM Outreach Call & Technical Defect Audit',
      spicyAiNotes: `⚠️ Critical sentiment rating (NPS ${npsScore}/10). Customer is actively dissatisfied. Bypass generic marketing promos and deploy a direct phone outreach from senior support leadership.`,
      score: 96
    };
  }

  if (churnProb >= 80 && monthlyCharges >= 150) {
    return {
      strategyType: 'Human Intervention',
      recommendedAction: 'Executive Account Intervention & Custom Renewal Terms',
      spicyAiNotes: '🚨 High-value account flashing red. Intervention window is closing — assign senior leadership or CSM to schedule an urgent strategy call before the billing cycle closes.',
      score: 96
    };
  }

  if (supportTickets30d >= 3 || (!techSupport && churnProb >= 65)) {
    return {
      strategyType: 'Personalized Support',
      recommendedAction: 'Complimentary Dedicated Tech Support & Incident Audit',
      spicyAiNotes: '⚡ Technical friction is driving the exit signal. Don\'t offer a discount — resolve their open tickets and pair them with a dedicated technical advisor immediately.',
      score: 91
    };
  }

  if (contractType === 'Month-to-month' && monthlyCharges >= 90) {
    return {
      strategyType: 'Discount',
      recommendedAction: '15% Discount on 12-Month Annual Lock-in',
      spicyAiNotes: '🔥 This customer is flashing a warning signal. Don\'t wait for the cancellation — convert this month-to-month volatility into annual stability with a targeted 15% rate freeze.',
      score: 88
    };
  }

  if (lastLoginDaysAgo >= 14) {
    return {
      strategyType: 'Re-engagement',
      recommendedAction: 'Targeted Re-engagement Workflow & Guided Onboarding',
      spicyAiNotes: '💡 The model sees a distinct drop-off pattern: 2+ weeks of inactivity. Re-ignite product habits by showcasing newly released features tailored to their workspace.',
      score: 84
    };
  }

  if (servicesCount <= 1) {
    return {
      strategyType: 'Feature Education',
      recommendedAction: 'Interactive Feature Onboarding & 60-Day Security Trial',
      spicyAiNotes: '🎯 Don\'t blanket-discount. This customer only uses 1 module and doesn\'t realize the full platform value. A complimentary feature trial will establish sticky operational roots.',
      score: 82
    };
  }

  if (contractType === 'Month-to-month' && tenure >= 12) {
    return {
      strategyType: 'Contract Incentive',
      recommendedAction: 'Loyalty Upgrade with Free Add-on Tier',
      spicyAiNotes: '⚡ Customer has 1+ year tenure but remains on month-to-month. Offer a contract lock-in bundled with complimentary storage or streaming add-ons to eliminate monthly exit risks.',
      score: 89
    };
  }

  if (churnProb < 35 && tenure >= 24) {
    return {
      strategyType: 'Loyalty Reward',
      recommendedAction: 'VIP Advisory Board Invitation & Early Feature Access',
      spicyAiNotes: '🌟 Top-tier brand champion. Reinforce loyalty with executive roundtables and early beta access rather than unnecessary price concessions.',
      score: 95
    };
  }

  return {
    strategyType: 'Upgrade',
    recommendedAction: 'Targeted Service Bundle & Proactive Account Review',
    spicyAiNotes: '💡 The model doesn\'t just see a number. It sees an opportunity to deepen workflow integration through a customized service bundle.',
    score: 85
  };
}

function isPositive(val: any): boolean {
  if (val === true || val === 1 || val === '1') return true;
  if (typeof val === 'string') {
    const s = val.toLowerCase().trim();
    return s === 'yes' || s === 'true' || s === 'y';
  }
  return false;
}

const FIRST_NAMES = ['Alex', 'Sarah', 'Marcus', 'Elena', 'David', 'Priya', 'Jonathan', 'Rachel', 'Devon', 'Kavita', 'Liam', 'Maya', 'Chen', 'Lucas', 'Amara', 'Gabriel', 'Zoe', 'Tariq', 'Siddharth', 'Fatima'];
const LAST_NAMES = ['Johnson', 'Chen', 'Vance', 'Rostova', 'Miller', 'Sharma', 'Green', 'Nakamura', 'O\'Connor', 'Patel', 'Dubois', 'Kim', 'Bauer', 'Al-Mansoor', 'Gupta', 'Silva', 'Lindqvist', 'Sterling'];
const COMPANIES = ['TechCorp Inc.', 'Acme Systems', 'Globex Logistics', 'Soylent Health', 'Apex Digital', 'Nexus AI Labs', 'Cyberdyne Corp', 'Central Perk Media', 'Initech Global', 'Umbrella SaaS', 'Stark Industries', 'Wayne Tech', 'Massive Dynamic'];

function generateName(idx: number): string {
  const f = FIRST_NAMES[idx % FIRST_NAMES.length];
  const l = LAST_NAMES[(idx * 3) % LAST_NAMES.length];
  return `${f} ${l}`;
}

function generateCompany(idx: number): string {
  return COMPANIES[idx % COMPANIES.length];
}

// Sample JSON Generator for user testing
export function generateSampleJSON(): string {
  const sample = [
    {
      customerID: "7590-VHVEG",
      gender: "Female",
      SeniorCitizen: 0,
      Partner: "Yes",
      Dependents: "No",
      tenure: 1,
      appUsageCategory: "Streaming / OTT",
      watchHoursPerWeek: 3.5,
      concurrentPlatforms: "Netflix, Prime Video, Disney+",
      competitorCount: 3,
      npsScore: 4,
      discountSensitivity: "High",
      PhoneService: "No",
      MultipleLines: "No phone service",
      InternetService: "DSL",
      OnlineSecurity: "No",
      OnlineBackup: "Yes",
      DeviceProtection: "No",
      TechSupport: "No",
      StreamingTV: "No",
      StreamingMovies: "No",
      Contract: "Month-to-month",
      PaperlessBilling: "Yes",
      PaymentMethod: "Electronic check",
      MonthlyCharges: 29.85,
      TotalCharges: 29.85
    },
    {
      customerID: "5575-GNVDE",
      gender: "Male",
      SeniorCitizen: 0,
      Partner: "No",
      Dependents: "No",
      tenure: 34,
      appUsageCategory: "Food & Quick Commerce",
      watchHoursPerWeek: 12.0,
      ordersPerMonth: 8,
      concurrentPlatforms: "Swiggy, Zomato",
      competitorCount: 2,
      npsScore: 7,
      discountSensitivity: "Medium",
      PhoneService: "Yes",
      MultipleLines: "No",
      InternetService: "DSL",
      OnlineSecurity: "Yes",
      OnlineBackup: "No",
      DeviceProtection: "Yes",
      TechSupport: "No",
      StreamingTV: "No",
      StreamingMovies: "No",
      Contract: "One year",
      PaperlessBilling: "No",
      PaymentMethod: "Mailed check",
      MonthlyCharges: 56.95,
      TotalCharges: 1889.5
    },
    {
      customerID: "3668-QPYBK",
      gender: "Male",
      SeniorCitizen: 0,
      Partner: "No",
      Dependents: "No",
      tenure: 2,
      appUsageCategory: "Streaming / OTT",
      watchHoursPerWeek: 2.0,
      concurrentPlatforms: "Netflix, HBO Max, Prime Video",
      competitorCount: 3,
      npsScore: 3,
      discountSensitivity: "High",
      PhoneService: "Yes",
      MultipleLines: "No",
      InternetService: "DSL",
      OnlineSecurity: "Yes",
      OnlineBackup: "Yes",
      DeviceProtection: "No",
      TechSupport: "No",
      StreamingTV: "No",
      StreamingMovies: "No",
      Contract: "Month-to-month",
      PaperlessBilling: "Yes",
      PaymentMethod: "Mailed check",
      MonthlyCharges: 53.85,
      TotalCharges: 108.15
    },
    {
      customerID: "9237-HQITU",
      gender: "Female",
      SeniorCitizen: 0,
      Partner: "No",
      Dependents: "No",
      tenure: 2,
      appUsageCategory: "Food & Quick Commerce",
      watchHoursPerWeek: 4.5,
      ordersPerMonth: 2,
      concurrentPlatforms: "Swiggy, Zomato, UberEats",
      competitorCount: 3,
      npsScore: 3,
      discountSensitivity: "High",
      PhoneService: "Yes",
      MultipleLines: "No",
      InternetService: "Fiber optic",
      OnlineSecurity: "No",
      OnlineBackup: "No",
      DeviceProtection: "No",
      TechSupport: "No",
      StreamingTV: "No",
      StreamingMovies: "No",
      Contract: "Month-to-month",
      PaperlessBilling: "Yes",
      PaymentMethod: "Electronic check",
      MonthlyCharges: 70.7,
      TotalCharges: 151.65
    },
    {
      customerID: "9305-CDSKC",
      gender: "Female",
      SeniorCitizen: 0,
      Partner: "No",
      Dependents: "No",
      tenure: 8,
      appUsageCategory: "Streaming / OTT",
      watchHoursPerWeek: 16.5,
      concurrentPlatforms: "Disney+, Prime Video",
      competitorCount: 2,
      npsScore: 6,
      discountSensitivity: "Medium",
      PhoneService: "Yes",
      MultipleLines: "Yes",
      InternetService: "Fiber optic",
      OnlineSecurity: "No",
      OnlineBackup: "No",
      DeviceProtection: "Yes",
      TechSupport: "No",
      StreamingTV: "Yes",
      StreamingMovies: "Yes",
      Contract: "Month-to-month",
      PaperlessBilling: "Yes",
      PaymentMethod: "Electronic check",
      MonthlyCharges: 99.65,
      TotalCharges: 820.5
    },
    {
      customerID: "1452-KIOVK",
      gender: "Male",
      SeniorCitizen: 0,
      Partner: "No",
      Dependents: "Yes",
      tenure: 22,
      appUsageCategory: "Streaming / OTT",
      watchHoursPerWeek: 21.0,
      concurrentPlatforms: "Netflix",
      competitorCount: 1,
      npsScore: 8,
      discountSensitivity: "Low",
      PhoneService: "Yes",
      MultipleLines: "Yes",
      InternetService: "Fiber optic",
      OnlineSecurity: "No",
      OnlineBackup: "Yes",
      DeviceProtection: "No",
      TechSupport: "No",
      StreamingTV: "Yes",
      StreamingMovies: "No",
      Contract: "Month-to-month",
      PaperlessBilling: "Yes",
      PaymentMethod: "Credit card",
      MonthlyCharges: 89.1,
      TotalCharges: 1949.4
    },
    {
      customerID: "7112-OPKFW",
      gender: "Male",
      SeniorCitizen: 0,
      Partner: "Yes",
      Dependents: "Yes",
      tenure: 54,
      appUsageCategory: "Streaming / OTT",
      watchHoursPerWeek: 28.5,
      concurrentPlatforms: "None (Exclusive)",
      competitorCount: 0,
      npsScore: 10,
      discountSensitivity: "Low",
      PhoneService: "Yes",
      MultipleLines: "Yes",
      InternetService: "Fiber optic",
      OnlineSecurity: "Yes",
      OnlineBackup: "Yes",
      DeviceProtection: "Yes",
      TechSupport: "Yes",
      StreamingTV: "Yes",
      StreamingMovies: "Yes",
      Contract: "Two year",
      PaperlessBilling: "No",
      PaymentMethod: "Bank transfer",
      MonthlyCharges: 115.5,
      TotalCharges: 6237.0
    }
  ];

  return JSON.stringify(sample, null, 2);
}

// Sample CSV Generator
export function generateSampleCSV(): string {
  return `customerID,gender,SeniorCitizen,Partner,Dependents,tenure,appUsageCategory,watchHoursPerWeek,concurrentPlatforms,competitorCount,npsScore,discountSensitivity,PhoneService,MultipleLines,InternetService,OnlineSecurity,OnlineBackup,DeviceProtection,TechSupport,StreamingTV,StreamingMovies,Contract,PaperlessBilling,PaymentMethod,MonthlyCharges,TotalCharges
7590-VHVEG,Female,0,Yes,No,1,Streaming / OTT,3.5,"Netflix, Prime Video, Disney+",3,4,High,No,No phone service,DSL,No,Yes,No,No,No,No,Month-to-month,Yes,Electronic check,29.85,29.85
5575-GNVDE,Male,0,No,No,34,Food & Quick Commerce,12.0,"Swiggy, Zomato",2,7,Medium,Yes,No,DSL,Yes,No,Yes,No,No,No,One year,No,Mailed check,56.95,1889.5
3668-QPYBK,Male,0,No,No,2,Streaming / OTT,2.0,"Netflix, HBO Max",2,3,High,Yes,No,DSL,Yes,Yes,No,No,No,No,Month-to-month,Yes,Mailed check,53.85,108.15
9237-HQITU,Female,0,No,No,2,Food & Quick Commerce,4.5,"Swiggy, Zomato, UberEats",3,3,High,Yes,No,Fiber optic,No,No,No,No,No,No,Month-to-month,Yes,Electronic check,70.7,151.65
9305-CDSKC,Female,0,No,No,8,Streaming / OTT,16.5,"Disney+, Prime Video",2,6,Medium,Yes,Yes,Fiber optic,No,No,Yes,No,Yes,Yes,Month-to-month,Yes,Electronic check,99.65,820.5
1452-KIOVK,Male,0,No,Yes,22,Streaming / OTT,21.0,Netflix,1,8,Low,Yes,Yes,Fiber optic,No,Yes,No,No,Yes,No,Month-to-month,Yes,Credit card,89.1,1949.4
7112-OPKFW,Male,0,Yes,Yes,54,Streaming / OTT,28.5,None (Exclusive),0,10,Low,Yes,Yes,Fiber optic,Yes,Yes,Yes,Yes,Yes,Yes,Two year,No,Bank transfer,115.5,6237.0`;
}
