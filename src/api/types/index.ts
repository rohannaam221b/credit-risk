// Base API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  data: T;
  message?: string;
  timestamp: string;
  requestId: string;
}

export interface ApiError {
  success: false;
  error: {
    code: string;
    message: string;
    details?: any;
    field?: string;
  };
  timestamp: string;
  requestId: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

// User Types
export interface User {
  id: string;
  email: string;
  name: string;
  phone: string;
  dateOfBirth: string;
  panNumber: string;
  address: Address;
  kycStatus: 'pending' | 'verified' | 'rejected';
  createdAt: string;
  updatedAt: string;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

// Credit Card Types
export interface CreditCard {
  id: string;
  cardNumber: string; // Masked
  cardType: 'classic' | 'gold' | 'platinum' | 'titanium' | 'cobranded' | 'business';
  status: 'active' | 'blocked' | 'expired' | 'suspended';
  creditLimit: number;
  availableLimit: number;
  expiryDate: string;
  issuedDate: string;
  rewards: {
    points: number;
    cashback: number;
  };
}

export interface CreditCardApplication {
  id: string;
  userId: string;
  cardType: string;
  status: 'submitted' | 'under_review' | 'approved' | 'rejected' | 'pending_documents';
  applicationDate: string;
  expectedDecisionDate: string;
  requiredDocuments?: string[];
  riskScore: number;
  approvedLimit?: number;
  rejectionReason?: string;
}

export interface Transaction {
  id: string;
  cardId: string;
  amount: number;
  currency: string;
  merchant: string;
  category: string;
  description: string;
  date: string;
  type: 'purchase' | 'payment' | 'refund' | 'fee';
  status: 'completed' | 'pending' | 'failed';
  location?: {
    city: string;
    country: string;
  };
}

// Loan Types
export interface LoanType {
  id: string;
  name: string;
  description: string;
  interestRate: {
    min: number;
    max: number;
  };
  tenure: {
    min: number; // months
    max: number; // months
  };
  loanAmount: {
    min: number;
    max: number;
  };
  eligibilityCriteria: string[];
  requiredDocuments: string[];
  processingTime: string;
  features: string[];
}

export interface LoanApplication {
  id: string;
  userId: string;
  loanType: string;
  requestedAmount: number;
  tenure: number;
  purpose: string;
  status: 'submitted' | 'under_review' | 'approved' | 'rejected' | 'disbursed';
  applicationDate: string;
  riskScore: number;
  approvedAmount?: number;
  interestRate?: number;
  emi?: number;
  disbursementDate?: string;
  rejectionReason?: string;
}

export interface LoanEligibility {
  isEligible: boolean;
  eligibleAmount: {
    min: number;
    max: number;
  };
  recommendedTenure: number[];
  interestRate: number;
  emi: number;
  factors: {
    creditScore: number;
    incomeStability: string;
    existingDebt: number;
    repaymentHistory: string;
  };
  recommendations: string[];
}

// Risk Assessment Types
export interface RiskScore {
  score: number; // 300-850
  grade: 'A' | 'B' | 'C' | 'D' | 'E';
  category: 'excellent' | 'good' | 'fair' | 'poor' | 'very_poor';
  factors: RiskFactor[];
  lastUpdated: string;
  nextUpdate: string;
}

export interface RiskFactor {
  factor: string;
  impact: 'positive' | 'negative' | 'neutral';
  weight: number;
  description: string;
  recommendation?: string;
}

export interface RiskAnalysis {
  userId: string;
  overallRisk: 'low' | 'medium' | 'high' | 'very_high';
  riskScore: number;
  creditUtilization: number;
  paymentHistory: {
    onTimePayments: number;
    latePayments: number;
    missedPayments: number;
  };
  creditAge: number; // months
  creditInquiries: number;
  debtToIncomeRatio: number;
  recommendations: string[];
  alerts: RiskAlert[];
}

export interface RiskAlert {
  id: string;
  type: 'payment_due' | 'high_utilization' | 'suspicious_activity' | 'credit_score_change';
  severity: 'low' | 'medium' | 'high' | 'critical';
  message: string;
  actionRequired: boolean;
  createdAt: string;
  isRead: boolean;
}

// Portfolio Analytics
export interface PortfolioMetrics {
  totalCustomers: number;
  totalCreditIssued: number;
  totalLoansIssued: number;
  defaultRate: number;
  averageCreditScore: number;
  portfolioRisk: 'low' | 'medium' | 'high';
  processingQueue: number;
  monthlyGrowth: number;
  riskDistribution: {
    low: number;
    medium: number;
    high: number;
    very_high: number;
  };
}

// Chat Types
export interface ChatMessage {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: string;
  context?: {
    service: string;
    operation: string;
    data?: any;
  };
  attachments?: ChatAttachment[];
}

export interface ChatAttachment {
  id: string;
  type: 'document' | 'image' | 'video';
  filename: string;
  url: string;
  size: number;
}

export interface ChatContext {
  sessionId: string;
  userId: string;
  currentService?: string;
  currentOperation?: string;
  conversationState: any;
  metadata: {
    startTime: string;
    lastActivity: string;
    messagesCount: number;
  };
}

// Document Types
export interface Document {
  id: string;
  userId: string;
  type: 'pan_card' | 'aadhar' | 'passport' | 'driving_license' | 'bank_statement' | 'salary_slip' | 'itr' | 'other';
  filename: string;
  url: string;
  status: 'uploaded' | 'processing' | 'verified' | 'rejected';
  uploadDate: string;
  verificationDate?: string;
  extractedData?: any;
  rejectionReason?: string;
}

// Notification Types
export interface Notification {
  id: string;
  userId: string;
  type: 'application_update' | 'payment_due' | 'security_alert' | 'promotional' | 'system';
  title: string;
  message: string;
  priority: 'low' | 'medium' | 'high';
  isRead: boolean;
  actionUrl?: string;
  createdAt: string;
  expiresAt?: string;
}

// Payment Types
export interface Payment {
  id: string;
  cardId: string;
  amount: number;
  currency: string;
  paymentDate: string;
  dueDate: string;
  status: 'pending' | 'completed' | 'failed' | 'cancelled';
  paymentMethod: 'bank_transfer' | 'upi' | 'net_banking' | 'debit_card';
  reference: string;
}

// Dispute Types
export interface Dispute {
  id: string;
  transactionId: string;
  cardId: string;
  amount: number;
  reason: string;
  description: string;
  status: 'raised' | 'under_investigation' | 'resolved' | 'rejected';
  raisedDate: string;
  resolvedDate?: string;
  resolution?: string;
  documents: string[];
}

// Benefits and Rewards
export interface Benefit {
  id: string;
  cardType: string;
  category: string;
  title: string;
  description: string;
  value: string;
  terms: string[];
  isActive: boolean;
}

export interface RewardRedemption {
  id: string;
  userId: string;
  pointsUsed: number;
  rewardType: 'cashback' | 'voucher' | 'miles' | 'merchandise';
  rewardValue: number;
  redemptionDate: string;
  status: 'processed' | 'pending' | 'cancelled';
  deliveryDetails?: any;
}

// API Request Types
export interface CreditApplicationRequest {
  personalInfo: {
    fullName: string;
    dateOfBirth: string;
    panNumber: string;
    email: string;
    phone: string;
  };
  addressInfo: Address;
  employmentInfo: {
    type: 'salaried' | 'self_employed' | 'business' | 'retired';
    company: string;
    designation: string;
    experience: number; // years
    monthlyIncome: number;
  };
  financialInfo: {
    bankAccount: {
      accountNumber: string;
      ifscCode: string;
      bankName: string;
    };
    existingCards: number;
    existingLoans: number;
    monthlyExpenses: number;
  };
  cardType: string;
  requestedLimit?: number;
}

export interface LoanApplicationRequest {
  personalInfo: {
    fullName: string;
    dateOfBirth: string;
    panNumber: string;
    email: string;
    phone: string;
  };
  loanDetails: {
    type: string;
    amount: number;
    tenure: number;
    purpose: string;
  };
  employmentInfo: {
    type: 'salaried' | 'self_employed' | 'business';
    monthlyIncome: number;
    companyName: string;
    experience: number;
  };
  coApplicant?: {
    name: string;
    relation: string;
    income: number;
  };
  collateral?: {
    type: string;
    value: number;
    description: string;
  };
}