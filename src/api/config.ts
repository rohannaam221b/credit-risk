// API Configuration
export const API_CONFIG = {
  // Base URLs for different services
  BASE_URL: process.env.VITE_API_BASE_URL || 'https://api.creditbot.com/v1',
  CREDIT_SERVICE_URL: process.env.VITE_CREDIT_API_URL || 'https://api.creditbot.com/v1/credit',
  LOAN_SERVICE_URL: process.env.VITE_LOAN_API_URL || 'https://api.creditbot.com/v1/loans',
  RISK_SERVICE_URL: process.env.VITE_RISK_API_URL || 'https://api.creditbot.com/v1/risk',
  ANALYTICS_SERVICE_URL: process.env.VITE_ANALYTICS_API_URL || 'https://api.creditbot.com/v1/analytics',
  
  // Authentication
  API_KEY: process.env.VITE_API_KEY || 'YOUR_API_KEY_HERE',
  
  // Timeouts and retries
  REQUEST_TIMEOUT: 30000, // 30 seconds
  MAX_RETRIES: 3,
  
  // API Versions
  CURRENT_VERSION: 'v1',
  
  // Feature flags
  FEATURES: {
    REAL_TIME_SCORING: true,
    FRAUD_DETECTION: true,
    DOCUMENT_ANALYSIS: true,
    VOICE_PROCESSING: false,
  }
};

// HTTP Status Codes
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  ACCEPTED: 202,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  UNPROCESSABLE_ENTITY: 422,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER_ERROR: 500,
  SERVICE_UNAVAILABLE: 503,
} as const;

// API Endpoints
export const API_ENDPOINTS = {
  // Authentication
  AUTH: {
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    VERIFY: '/auth/verify',
  },
  
  // Credit Card Services
  CREDIT: {
    CARDS: '/credit/cards',
    APPLICATION: '/credit/application',
    STATUS: '/credit/application/status',
    LIMIT: '/credit/limit',
    TRANSACTIONS: '/credit/transactions',
    BLOCK_CARD: '/credit/block',
    DISPUTE: '/credit/dispute',
    BENEFITS: '/credit/benefits',
    PAYMENT: '/credit/payment',
    REWARDS: '/credit/rewards',
  },
  
  // Loan Services
  LOANS: {
    TYPES: '/loans/types',
    APPLICATION: '/loans/application',
    ELIGIBILITY: '/loans/eligibility',
    CALCULATOR: '/loans/calculator',
    STATUS: '/loans/status',
    DOCUMENTS: '/loans/documents',
    APPROVAL: '/loans/approval',
  },
  
  // Risk Assessment
  RISK: {
    SCORE: '/risk/score',
    ANALYSIS: '/risk/analysis',
    MONITORING: '/risk/monitoring',
    ALERTS: '/risk/alerts',
    FACTORS: '/risk/factors',
    PORTFOLIO: '/risk/portfolio',
    COMPLIANCE: '/risk/compliance',
    FRAUD: '/risk/fraud',
  },
  
  // Analytics
  ANALYTICS: {
    DASHBOARD: '/analytics/dashboard',
    METRICS: '/analytics/metrics',
    REPORTS: '/analytics/reports',
    TRENDS: '/analytics/trends',
  },
  
  // User Management
  USER: {
    PROFILE: '/user/profile',
    PREFERENCES: '/user/preferences',
    HISTORY: '/user/history',
    DOCUMENTS: '/user/documents',
  },
  
  // Chat and AI
  CHAT: {
    MESSAGE: '/chat/message',
    HISTORY: '/chat/history',
    CONTEXT: '/chat/context',
    FEEDBACK: '/chat/feedback',
  },
  
  // File Upload
  UPLOAD: {
    DOCUMENT: '/upload/document',
    IMAGE: '/upload/image',
    BULK: '/upload/bulk',
  },
  
  // Notifications
  NOTIFICATIONS: {
    LIST: '/notifications',
    MARK_READ: '/notifications/read',
    PREFERENCES: '/notifications/preferences',
  },
} as const;