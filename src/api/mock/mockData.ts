import type {
  CreditCard,
  CreditCardApplication,
  Transaction,
  LoanType,
  LoanApplication,
  RiskScore,
  RiskAnalysis,
  PortfolioMetrics,
  ChatMessage,
  User,
} from '../types';

// Mock Users
export const mockUsers: User[] = [
  {
    id: 'user_123',
    email: 'john.doe@example.com',
    name: 'John Doe',
    phone: '+91-9876543210',
    dateOfBirth: '1990-01-01',
    panNumber: 'ABCDE1234F',
    address: {
      street: '123 Main Street',
      city: 'Mumbai',
      state: 'Maharashtra',
      zipCode: '400001',
      country: 'India',
    },
    kycStatus: 'verified',
    createdAt: '2023-01-15T10:30:00Z',
    updatedAt: '2024-01-15T10:30:00Z',
  },
  {
    id: 'user_456',
    email: 'jane.smith@example.com',
    name: 'Jane Smith',
    phone: '+91-9876543211',
    dateOfBirth: '1985-05-15',
    panNumber: 'FGHIJ5678K',
    address: {
      street: '456 Oak Avenue',
      city: 'Delhi',
      state: 'Delhi',
      zipCode: '110001',
      country: 'India',
    },
    kycStatus: 'verified',
    createdAt: '2023-02-10T14:20:00Z',
    updatedAt: '2024-01-10T09:45:00Z',
  },
];

// Mock Credit Cards
export const mockCreditCards: CreditCard[] = [
  {
    id: 'card_123',
    cardNumber: '**** **** **** 1234',
    cardType: 'platinum',
    status: 'active',
    creditLimit: 100000,
    availableLimit: 85000,
    expiryDate: '2026-12-31',
    issuedDate: '2023-01-20',
    rewards: {
      points: 15000,
      cashback: 2500,
    },
  },
  {
    id: 'card_456',
    cardNumber: '**** **** **** 5678',
    cardType: 'gold',
    status: 'active',
    creditLimit: 50000,
    availableLimit: 42000,
    expiryDate: '2025-08-31',
    issuedDate: '2022-08-15',
    rewards: {
      points: 8500,
      cashback: 1200,
    },
  },
];

// Mock Transactions
export const mockTransactions: Transaction[] = [
  {
    id: 'txn_001',
    cardId: 'card_123',
    amount: 2500,
    currency: 'INR',
    merchant: 'Amazon India',
    category: 'Shopping',
    description: 'Online purchase - Electronics',
    date: '2024-01-14T15:30:00Z',
    type: 'purchase',
    status: 'completed',
    location: {
      city: 'Mumbai',
      country: 'India',
    },
  },
  {
    id: 'txn_002',
    cardId: 'card_123',
    amount: 5000,
    currency: 'INR',
    merchant: 'Swiggy',
    category: 'Food & Dining',
    description: 'Food delivery order',
    date: '2024-01-13T20:15:00Z',
    type: 'purchase',
    status: 'completed',
    location: {
      city: 'Mumbai',
      country: 'India',
    },
  },
  {
    id: 'txn_003',
    cardId: 'card_123',
    amount: 10000,
    currency: 'INR',
    merchant: 'HDFC Bank',
    category: 'Payment',
    description: 'Credit card bill payment',
    date: '2024-01-12T10:00:00Z',
    type: 'payment',
    status: 'completed',
  },
];

// Mock Loan Types
export const mockLoanTypes: LoanType[] = [
  {
    id: 'home_loan',
    name: 'Home Loan',
    description: 'Loans for purchasing or constructing residential property',
    interestRate: {
      min: 8.5,
      max: 11.5,
    },
    tenure: {
      min: 12,
      max: 300,
    },
    loanAmount: {
      min: 500000,
      max: 10000000,
    },
    eligibilityCriteria: [
      'Minimum age: 21 years',
      'Maximum age: 65 years',
      'Minimum income: ₹30,000 per month',
      'Stable employment for at least 2 years',
    ],
    requiredDocuments: [
      'Salary slips (last 3 months)',
      'Bank statements (last 6 months)',
      'Property documents',
      'Identity and address proof',
    ],
    processingTime: '7-10 working days',
    features: [
      'Competitive interest rates',
      'Flexible repayment options',
      'Tax benefits under Section 80C and 24',
      'Balance transfer facility',
    ],
  },
  {
    id: 'personal_loan',
    name: 'Personal Loan',
    description: 'Unsecured loans for personal financial needs',
    interestRate: {
      min: 10.5,
      max: 24.0,
    },
    tenure: {
      min: 12,
      max: 84,
    },
    loanAmount: {
      min: 50000,
      max: 4000000,
    },
    eligibilityCriteria: [
      'Minimum age: 21 years',
      'Maximum age: 60 years',
      'Minimum income: ₹25,000 per month',
      'Good credit score (700+)',
    ],
    requiredDocuments: [
      'Salary slips (last 3 months)',
      'Bank statements (last 3 months)',
      'Identity and address proof',
      'Employment certificate',
    ],
    processingTime: '24-48 hours',
    features: [
      'No collateral required',
      'Quick approval',
      'Flexible end-use',
      'Part-payment facility',
    ],
  },
];

// Mock Credit Card Applications
export const mockCreditApplications: CreditCardApplication[] = [
  {
    id: 'app_123',
    userId: 'user_123',
    cardType: 'platinum',
    status: 'approved',
    applicationDate: '2024-01-10T10:30:00Z',
    expectedDecisionDate: '2024-01-15T00:00:00Z',
    riskScore: 750,
    approvedLimit: 80000,
  },
  {
    id: 'app_456',
    userId: 'user_456',
    cardType: 'gold',
    status: 'under_review',
    applicationDate: '2024-01-12T14:20:00Z',
    expectedDecisionDate: '2024-01-17T00:00:00Z',
    riskScore: 720,
    requiredDocuments: ['salary_slip', 'bank_statement'],
  },
];

// Mock Loan Applications
export const mockLoanApplications: LoanApplication[] = [
  {
    id: 'loan_app_123',
    userId: 'user_123',
    loanType: 'home_loan',
    requestedAmount: 2000000,
    tenure: 240,
    purpose: 'Purchase of residential property',
    status: 'approved',
    applicationDate: '2024-01-05T09:00:00Z',
    riskScore: 780,
    approvedAmount: 1800000,
    interestRate: 9.2,
    emi: 18500,
    disbursementDate: '2024-01-20T00:00:00Z',
  },
  {
    id: 'loan_app_456',
    userId: 'user_456',
    loanType: 'personal_loan',
    requestedAmount: 500000,
    tenure: 36,
    purpose: 'Home renovation',
    status: 'under_review',
    applicationDate: '2024-01-12T11:30:00Z',
    riskScore: 720,
  },
];

// Mock Risk Scores
export const mockRiskScores: RiskScore[] = [
  {
    score: 750,
    grade: 'A',
    category: 'excellent',
    factors: [
      {
        factor: 'Payment History',
        impact: 'positive',
        weight: 35,
        description: 'Excellent payment history with no missed payments',
        recommendation: 'Continue maintaining timely payments',
      },
      {
        factor: 'Credit Utilization',
        impact: 'positive',
        weight: 30,
        description: 'Low credit utilization ratio of 15%',
        recommendation: 'Keep utilization below 30%',
      },
      {
        factor: 'Credit History Length',
        impact: 'positive',
        weight: 15,
        description: 'Good credit history of 4 years',
        recommendation: 'Keep old accounts open to maintain history',
      },
      {
        factor: 'Credit Mix',
        impact: 'neutral',
        weight: 10,
        description: 'Good mix of credit cards and loans',
      },
      {
        factor: 'New Credit',
        impact: 'neutral',
        weight: 10,
        description: 'Moderate number of recent inquiries',
        recommendation: 'Limit new credit applications',
      },
    ],
    lastUpdated: '2024-01-15T00:00:00Z',
    nextUpdate: '2024-02-15T00:00:00Z',
  },
];

// Mock Risk Analysis
export const mockRiskAnalysis: RiskAnalysis = {
  userId: 'user_123',
  overallRisk: 'low',
  riskScore: 750,
  creditUtilization: 15,
  paymentHistory: {
    onTimePayments: 95,
    latePayments: 2,
    missedPayments: 0,
  },
  creditAge: 48,
  creditInquiries: 3,
  debtToIncomeRatio: 25,
  recommendations: [
    'Maintain current payment behavior',
    'Consider increasing credit limits to improve utilization ratio',
    'Avoid applying for new credit in the next 6 months',
  ],
  alerts: [
    {
      id: 'alert_001',
      type: 'credit_score_change',
      severity: 'low',
      message: 'Your credit score increased by 10 points this month',
      actionRequired: false,
      createdAt: '2024-01-15T08:00:00Z',
      isRead: false,
    },
  ],
};

// Mock Portfolio Metrics
export const mockPortfolioMetrics: PortfolioMetrics = {
  totalCustomers: 125000,
  totalCreditIssued: 5000000000,
  totalLoansIssued: 8000000000,
  defaultRate: 2.3,
  averageCreditScore: 742,
  portfolioRisk: 'medium',
  processingQueue: 127,
  monthlyGrowth: 8.5,
  riskDistribution: {
    low: 45,
    medium: 35,
    high: 15,
    very_high: 5,
  },
};

// Mock Chat Messages
export const mockChatMessages: ChatMessage[] = [
  {
    id: 'msg_001',
    content: 'Hello! Welcome to CreditBot Credit & Risk Services 🤖',
    isUser: false,
    timestamp: '2024-01-15T10:00:00Z',
    context: {
      service: 'greeting',
      operation: 'initial',
    },
  },
  {
    id: 'msg_002',
    content: 'I want to apply for a credit card',
    isUser: true,
    timestamp: '2024-01-15T10:01:00Z',
  },
  {
    id: 'msg_003',
    content: 'Great! I can help you apply for a credit card. What type of card are you interested in?',
    isUser: false,
    timestamp: '2024-01-15T10:01:30Z',
    context: {
      service: 'credit_cards',
      operation: 'application',
    },
  },
];

// Mock API Responses for testing
export const mockApiResponses = {
  // Credit Card Responses
  getUserCards: {
    success: true,
    data: mockCreditCards,
    message: 'Credit cards retrieved successfully',
    timestamp: new Date().toISOString(),
    requestId: 'req_' + Math.random().toString(36).substr(2, 9),
  },

  creditCardApplication: {
    success: true,
    data: mockCreditApplications[0],
    message: 'Application submitted successfully',
    timestamp: new Date().toISOString(),
    requestId: 'req_' + Math.random().toString(36).substr(2, 9),
  },

  // Loan Responses
  loanTypes: {
    success: true,
    data: mockLoanTypes,
    message: 'Loan types retrieved successfully',
    timestamp: new Date().toISOString(),
    requestId: 'req_' + Math.random().toString(36).substr(2, 9),
  },

  loanEligibility: {
    success: true,
    data: {
      isEligible: true,
      eligibleAmount: {
        min: 1500000,
        max: 2500000,
      },
      recommendedTenure: [180, 240, 300],
      interestRate: 9.2,
      emi: 18500,
      factors: {
        creditScore: 750,
        incomeStability: 'stable',
        existingDebt: 15000,
        repaymentHistory: 'excellent',
      },
      recommendations: [
        'Your profile qualifies for our best rates',
        'Consider a longer tenure to reduce EMI',
      ],
    },
    message: 'Eligibility check completed',
    timestamp: new Date().toISOString(),
    requestId: 'req_' + Math.random().toString(36).substr(2, 9),
  },

  // Risk Assessment Responses
  creditScore: {
    success: true,
    data: mockRiskScores[0],
    message: 'Credit score retrieved successfully',
    timestamp: new Date().toISOString(),
    requestId: 'req_' + Math.random().toString(36).substr(2, 9),
  },

  riskAnalysis: {
    success: true,
    data: mockRiskAnalysis,
    message: 'Risk analysis completed',
    timestamp: new Date().toISOString(),
    requestId: 'req_' + Math.random().toString(36).substr(2, 9),
  },

  // Portfolio Metrics
  portfolioMetrics: {
    success: true,
    data: mockPortfolioMetrics,
    message: 'Portfolio metrics retrieved successfully',
    timestamp: new Date().toISOString(),
    requestId: 'req_' + Math.random().toString(36).substr(2, 9),
  },

  // Error Responses
  unauthorized: {
    success: false,
    error: {
      code: 'UNAUTHORIZED',
      message: 'Invalid or missing authentication token',
    },
    timestamp: new Date().toISOString(),
    requestId: 'req_' + Math.random().toString(36).substr(2, 9),
  },

  validation_error: {
    success: false,
    error: {
      code: 'VALIDATION_ERROR',
      message: 'Request validation failed',
      details: {
        field: 'email',
        reason: 'Invalid email format',
      },
    },
    timestamp: new Date().toISOString(),
    requestId: 'req_' + Math.random().toString(36).substr(2, 9),
  },

  rate_limit: {
    success: false,
    error: {
      code: 'RATE_LIMIT_EXCEEDED',
      message: 'Too many requests. Please try again later.',
    },
    timestamp: new Date().toISOString(),
    requestId: 'req_' + Math.random().toString(36).substr(2, 9),
  },
};

// Utility functions for mock data
export const generateMockUser = (overrides: Partial<User> = {}): User => {
  const baseUser = mockUsers[0];
  return {
    ...baseUser,
    id: 'user_' + Math.random().toString(36).substr(2, 9),
    ...overrides,
  };
};

export const generateMockTransaction = (cardId: string, overrides: Partial<Transaction> = {}): Transaction => {
  return {
    id: 'txn_' + Math.random().toString(36).substr(2, 9),
    cardId,
    amount: Math.floor(Math.random() * 10000) + 500,
    currency: 'INR',
    merchant: 'Test Merchant',
    category: 'Shopping',
    description: 'Test transaction',
    date: new Date().toISOString(),
    type: 'purchase',
    status: 'completed',
    ...overrides,
  };
};

export const generateMockCreditScore = (userId: string, score: number = 750): RiskScore => {
  return {
    score,
    grade: score >= 800 ? 'A+' : score >= 750 ? 'A' : score >= 700 ? 'B' : score >= 650 ? 'C' : 'D',
    category: score >= 800 ? 'excellent' : score >= 750 ? 'excellent' : score >= 700 ? 'good' : score >= 650 ? 'fair' : 'poor',
    factors: mockRiskScores[0].factors,
    lastUpdated: new Date().toISOString(),
    nextUpdate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days from now
  };
};