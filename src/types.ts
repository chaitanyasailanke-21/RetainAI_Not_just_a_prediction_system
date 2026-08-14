export type RiskLevel = 'High' | 'Medium' | 'Low';

export type RetentionStrategyType = 
  | 'Discount' 
  | 'Upgrade' 
  | 'Loyalty Reward' 
  | 'Personalized Support' 
  | 'Re-engagement' 
  | 'Feature Education' 
  | 'Contract Incentive' 
  | 'Human Intervention';

export interface ShapFactor {
  id: string;
  name: string;
  impact: number; // e.g. +0.34 or -0.12
  detail: string;
  category: 'Billing' | 'Contract' | 'Support' | 'Usage' | 'Demographics';
}

export interface Customer {
  id: string;
  name: string;
  company: string;
  email: string;
  churnProb: number; // 0 to 100
  riskLevel: RiskLevel;
  tenureMonths: number;
  contractType: 'Month-to-month' | 'One year' | 'Two year';
  monthlyCharges: number;
  totalCharges: number;
  mrr: number;
  supportTickets30d: number;
  lastLoginDaysAgo: number;
  attachedServicesCount: number;
  paymentMethod: 'Credit Card' | 'Bank Transfer' | 'Electronic Check' | string;
  shapFactors: ShapFactor[];
  aiNotes?: string;
  recommendedAction?: string;
  retentionStrategyType?: RetentionStrategyType;
  retentionScore?: number; // 0 - 100

  // App Engagement & Consumption Dynamics
  watchHoursPerWeek?: number; // Weekly watch / active app hours
  ordersPerMonth?: number; // Monthly transactions/orders (for food delivery & e-com)
  daysSinceLastActive?: number;
  appUsageCategory?: 'Streaming / OTT' | 'Food & Quick Commerce' | 'SaaS & Enterprise' | 'Telecom & Broadband' | 'E-commerce';

  // Multi-Platform & Competitor Multi-Homing
  concurrentPlatforms?: string[]; // e.g. Netflix, Prime Video, Disney+, Swiggy, Zomato, UberEats
  competitorCount?: number;
  primaryCompetitor?: string;
  competitorLoyaltyRisk?: 'High' | 'Moderate' | 'Low';

  // Customer Friction & Satisfaction Signals
  npsScore?: number; // 1 to 10
  discountSensitivity?: 'High' | 'Medium' | 'Low';
  appCrashes30d?: number;
}

export interface RetentionStrategy {
  id: string;
  title: string;
  type: RetentionStrategyType;
  badge: 'High Impact' | 'Medium Impact' | 'Varied Impact';
  targetSegment: string;
  recommendedAction: string;
  description: string;
  estimatedSuccessRate: string;
  iconName: string;
  defaultChannel: 'Email' | 'SMS' | 'Push' | 'WhatsApp';
}

export interface DatasetStats {
  totalCustomers: number;
  highRiskCount: number;
  mediumRiskCount: number;
  lowRiskCount: number;
  avgChurnProb: number;
  mrrAtRisk: number;
  isUploadedDataset?: boolean;
}

export interface UserProfile {
  userId: string;
  name: string;
  email: string;
  company: string;
  role: 'Admin' | 'Analyst' | 'Marketing' | 'Customer Success' | 'Viewer';
  industry: 'SaaS' | 'Telecom' | 'E-commerce' | 'Banking' | 'Retail' | 'Subscription' | 'Education' | 'Other';
  goal?: string;
  businessSize?: 'Startup' | 'Small Business' | 'Mid-Market' | 'Enterprise';
  lastLogin?: string;
  theme?: 'dark' | 'light';
  fontSize?: 'sm' | 'md' | 'lg' | 'xl';
}

export interface CampaignPlan {
  id: string;
  title: string;
  segment: string;
  objective: string;
  audienceCount: number;
  offer: string;
  emailSubject: string;
  emailBody: string;
  smsCopy: string;
  pushCopy: string;
  whatsappCopy: string;
  recommendedTiming: string;
  createdAt: string;
}

export type ActiveTab = 
  | 'landing'
  | 'signup'
  | 'login'
  | 'dashboard'
  | 'customers'
  | 'predictions'
  | 'risk-matrix'
  | 'recommendations'
  | 'retention-actions'
  | 'campaigns'
  | 'explainability'
  | 'model-comparison'
  | 'copilot'
  | 'reports'
  | 'upload-dataset'
  | 'notifications'
  | 'settings';
