import { apiRequest } from '../utils/http';
import { API_ENDPOINTS } from '../config';
import type {
  RiskScore,
  RiskAnalysis,
  RiskAlert,
  PortfolioMetrics,
  ApiResponse,
} from '../types';

export class RiskService {
  // Get credit score for a user
  static async getCreditScore(userId: string): Promise<ApiResponse<RiskScore>> {
    return apiRequest.get(`${API_ENDPOINTS.RISK.SCORE}/${userId}`);
  }

  // Get historical credit scores
  static async getCreditScoreHistory(
    userId: string,
    period: 'last_6_months' | 'last_year' | 'last_2_years'
  ): Promise<ApiResponse<Array<{
    date: string;
    score: number;
    grade: string;
    changeFromPrevious: number;
    factors: Array<{
      factor: string;
      impact: 'positive' | 'negative';
      change: string;
    }>;
  }>>> {
    return apiRequest.get(`${API_ENDPOINTS.RISK.SCORE}/${userId}/history?period=${period}`);
  }

  // Get comprehensive risk analysis
  static async getRiskAnalysis(userId: string): Promise<ApiResponse<RiskAnalysis>> {
    return apiRequest.get(`${API_ENDPOINTS.RISK.ANALYSIS}/${userId}`);
  }

  // Perform real-time risk assessment
  static async performRealTimeAssessment(assessmentData: {
    userId: string;
    transactionData?: {
      amount: number;
      merchantType: string;
      location: string;
      timeOfDay: string;
    };
    applicationData?: {
      requestedAmount: number;
      productType: string;
      employmentInfo: any;
    };
  }): Promise<ApiResponse<{
    riskScore: number;
    riskLevel: 'low' | 'medium' | 'high' | 'very_high';
    confidence: number;
    factors: Array<{
      factor: string;
      weight: number;
      contribution: number;
      description: string;
    }>;
    recommendations: string[];
    alertsTriggered: string[];
  }>> {
    return apiRequest.post(API_ENDPOINTS.RISK.ANALYSIS, assessmentData);
  }

  // Get risk monitoring dashboard
  static async getRiskMonitoring(userId: string): Promise<ApiResponse<{
    currentStatus: {
      overallRisk: string;
      riskScore: number;
      lastUpdated: string;
    };
    metrics: {
      creditUtilization: number;
      paymentHistory: number;
      accountAge: number;
      creditInquiries: number;
      debtToIncomeRatio: number;
    };
    trends: Array<{
      metric: string;
      trend: 'improving' | 'stable' | 'declining';
      changePercentage: number;
      period: string;
    }>;
    recommendations: Array<{
      priority: 'high' | 'medium' | 'low';
      category: string;
      action: string;
      expectedImpact: string;
      timeframe: string;
    }>;
  }>> {
    return apiRequest.get(`${API_ENDPOINTS.RISK.MONITORING}/${userId}`);
  }

  // Get risk alerts for a user
  static async getRiskAlerts(userId: string): Promise<ApiResponse<RiskAlert[]>> {
    return apiRequest.get(`${API_ENDPOINTS.RISK.ALERTS}/${userId}`);
  }

  // Mark alert as read
  static async markAlertAsRead(alertId: string): Promise<ApiResponse<{ status: string }>> {
    return apiRequest.patch(`${API_ENDPOINTS.RISK.ALERTS}/${alertId}/read`);
  }

  // Configure risk alert preferences
  static async setAlertPreferences(userId: string, preferences: {
    creditScoreChanges: boolean;
    creditUtilizationThreshold: number;
    paymentReminders: boolean;
    fraudAlerts: boolean;
    portfolioChanges: boolean;
    emailNotifications: boolean;
    smsNotifications: boolean;
    pushNotifications: boolean;
  }): Promise<ApiResponse<{ status: string }>> {
    return apiRequest.post(`${API_ENDPOINTS.RISK.ALERTS}/${userId}/preferences`, preferences);
  }

  // Get risk factors breakdown
  static async getRiskFactors(userId: string): Promise<ApiResponse<{
    factors: Array<{
      category: string;
      factors: Array<{
        name: string;
        current: number;
        optimal: number;
        impact: 'positive' | 'negative' | 'neutral';
        weight: number;
        description: string;
        recommendations: string[];
      }>;
    }>;
    summary: {
      strengthsCount: number;
      improvementAreasCount: number;
      overallHealth: 'excellent' | 'good' | 'fair' | 'poor';
    };
  }>> {
    return apiRequest.get(`${API_ENDPOINTS.RISK.FACTORS}/${userId}`);
  }

  // Get portfolio-level risk metrics (for administrators)
  static async getPortfolioMetrics(): Promise<ApiResponse<PortfolioMetrics>> {
    return apiRequest.get(API_ENDPOINTS.RISK.PORTFOLIO);
  }

  // Get portfolio risk analysis by segments
  static async getPortfolioSegmentAnalysis(): Promise<ApiResponse<{
    segments: Array<{
      segment: string;
      customerCount: number;
      totalExposure: number;
      averageRiskScore: number;
      defaultRate: number;
      profitability: number;
      riskTrend: 'improving' | 'stable' | 'deteriorating';
    }>;
    riskDistribution: {
      lowRisk: number;
      mediumRisk: number;
      highRisk: number;
      veryHighRisk: number;
    };
    recommendations: string[];
  }>> {
    return apiRequest.get(`${API_ENDPOINTS.RISK.PORTFOLIO}/segments`);
  }

  // Get compliance reports
  static async getComplianceReport(
    reportType: 'regulatory' | 'internal' | 'audit',
    period: string
  ): Promise<ApiResponse<{
    reportId: string;
    reportType: string;
    period: string;
    generatedDate: string;
    summary: {
      totalAccounts: number;
      riskDistribution: any;
      complianceScore: number;
      violations: number;
    };
    details: any;
    recommendations: string[];
    reportUrl: string;
  }>> {
    return apiRequest.get(`${API_ENDPOINTS.RISK.COMPLIANCE}?type=${reportType}&period=${period}`);
  }

  // Perform fraud detection analysis
  static async performFraudDetection(detectionData: {
    userId: string;
    transactionData: {
      amount: number;
      merchant: string;
      location: {
        latitude: number;
        longitude: number;
        city: string;
        country: string;
      };
      device: {
        deviceId: string;
        ipAddress: string;
        userAgent: string;
      };
      timestamp: string;
    };
  }): Promise<ApiResponse<{
    fraudScore: number;
    riskLevel: 'low' | 'medium' | 'high' | 'critical';
    decision: 'approve' | 'review' | 'decline';
    confidence: number;
    reasons: Array<{
      factor: string;
      weight: number;
      description: string;
    }>;
    recommendedActions: string[];
    additionalVerificationRequired: boolean;
  }>> {
    return apiRequest.post(API_ENDPOINTS.RISK.FRAUD, detectionData);
  }

  // Get fraud patterns and statistics
  static async getFraudStatistics(
    period: 'last_week' | 'last_month' | 'last_quarter' | 'last_year'
  ): Promise<ApiResponse<{
    summary: {
      totalTransactions: number;
      fraudAttempts: number;
      fraudRate: number;
      preventedLoss: number;
    };
    patterns: Array<{
      pattern: string;
      frequency: number;
      severity: string;
      description: string;
    }>;
    trends: Array<{
      date: string;
      fraudAttempts: number;
      successfulBlocks: number;
      falsePositives: number;
    }>;
  }>> {
    return apiRequest.get(`${API_ENDPOINTS.RISK.FRAUD}/statistics?period=${period}`);
  }

  // Generate risk assessment report
  static async generateRiskReport(
    userId: string,
    reportType: 'detailed' | 'summary' | 'trends',
    format: 'pdf' | 'json' | 'csv'
  ): Promise<ApiResponse<{
    reportId: string;
    reportUrl: string;
    generatedDate: string;
    validUntil: string;
  }>> {
    return apiRequest.post(`${API_ENDPOINTS.RISK.ANALYSIS}/${userId}/report`, {
      reportType,
      format,
    });
  }

  // Simulate risk scenarios for stress testing
  static async simulateRiskScenarios(scenarioData: {
    scenarioType: 'economic_downturn' | 'interest_rate_change' | 'market_volatility' | 'custom';
    parameters: {
      severity: 'mild' | 'moderate' | 'severe';
      duration: number; // months
      affectedSegments: string[];
      customFactors?: any;
    };
    portfolioIds?: string[];
  }): Promise<ApiResponse<{
    scenarioId: string;
    results: {
      projectedDefaultRate: number;
      expectedLoss: number;
      riskScoreDistribution: any;
      affectedCustomers: number;
      recommendations: string[];
    };
    detailedAnalysis: any;
  }>> {
    return apiRequest.post(`${API_ENDPOINTS.RISK.ANALYSIS}/simulate`, scenarioData);
  }

  // Get early warning signals
  static async getEarlyWarningSignals(userId?: string): Promise<ApiResponse<{
    signals: Array<{
      id: string;
      type: 'payment_behavior' | 'credit_utilization' | 'income_change' | 'external_factors';
      severity: 'low' | 'medium' | 'high' | 'critical';
      description: string;
      userId?: string;
      detectedDate: string;
      recommendedActions: string[];
      confidence: number;
    }>;
    summary: {
      totalSignals: number;
      highSeverityCount: number;
      newSignalsToday: number;
    };
  }>> {
    const endpoint = userId 
      ? `${API_ENDPOINTS.RISK.MONITORING}/early-warning?userId=${userId}`
      : `${API_ENDPOINTS.RISK.MONITORING}/early-warning`;
    
    return apiRequest.get(endpoint);
  }
}