import { apiRequest } from '../utils/http';
import { API_ENDPOINTS } from '../config';
import type {
  CreditCard,
  CreditCardApplication,
  CreditApplicationRequest,
  Transaction,
  Payment,
  Dispute,
  Benefit,
  RewardRedemption,
  ApiResponse,
  PaginatedResponse,
} from '../types';

export class CreditService {
  // Get all credit cards for a user
  static async getUserCards(userId: string): Promise<ApiResponse<CreditCard[]>> {
    return apiRequest.get(`${API_ENDPOINTS.CREDIT.CARDS}?userId=${userId}`);
  }

  // Get specific credit card details
  static async getCardDetails(cardId: string): Promise<ApiResponse<CreditCard>> {
    return apiRequest.get(`${API_ENDPOINTS.CREDIT.CARDS}/${cardId}`);
  }

  // Apply for a new credit card
  static async applyForCard(applicationData: CreditApplicationRequest): Promise<ApiResponse<CreditCardApplication>> {
    return apiRequest.post(API_ENDPOINTS.CREDIT.APPLICATION, applicationData);
  }

  // Check application status
  static async getApplicationStatus(applicationId: string): Promise<ApiResponse<CreditCardApplication>> {
    return apiRequest.get(`${API_ENDPOINTS.CREDIT.STATUS}/${applicationId}`);
  }

  // Get all applications for a user
  static async getUserApplications(userId: string): Promise<ApiResponse<CreditCardApplication[]>> {
    return apiRequest.get(`${API_ENDPOINTS.CREDIT.APPLICATION}?userId=${userId}`);
  }

  // Request credit limit increase
  static async requestLimitIncrease(
    cardId: string,
    requestedLimit: number,
    reason?: string
  ): Promise<ApiResponse<{ requestId: string; status: string; expectedDecision: string }>> {
    return apiRequest.post(API_ENDPOINTS.CREDIT.LIMIT, {
      cardId,
      requestedLimit,
      reason,
    });
  }

  // Get current credit limit and utilization
  static async getCreditLimitInfo(cardId: string): Promise<ApiResponse<{
    currentLimit: number;
    availableLimit: number;
    utilization: number;
    eligibleForIncrease: boolean;
    maxEligibleLimit?: number;
  }>> {
    return apiRequest.get(`${API_ENDPOINTS.CREDIT.LIMIT}/${cardId}`);
  }

  // Block or report lost card
  static async blockCard(
    cardId: string,
    reason: 'lost' | 'stolen' | 'damaged' | 'suspected_fraud',
    reportDetails?: string
  ): Promise<ApiResponse<{ blockId: string; status: string; replacementCardETA: string }>> {
    return apiRequest.post(API_ENDPOINTS.CREDIT.BLOCK_CARD, {
      cardId,
      reason,
      reportDetails,
    });
  }

  // Unblock card
  static async unblockCard(cardId: string): Promise<ApiResponse<{ status: string }>> {
    return apiRequest.patch(`${API_ENDPOINTS.CREDIT.BLOCK_CARD}/${cardId}/unblock`);
  }

  // Get card transactions
  static async getTransactions(
    cardId: string,
    params?: {
      startDate?: string;
      endDate?: string;
      category?: string;
      limit?: number;
      offset?: number;
    }
  ): Promise<ApiResponse<PaginatedResponse<Transaction>>> {
    const searchParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value) searchParams.append(key, value.toString());
      });
    }
    
    return apiRequest.get(`${API_ENDPOINTS.CREDIT.TRANSACTIONS}/${cardId}?${searchParams}`);
  }

  // Get transaction details
  static async getTransactionDetails(transactionId: string): Promise<ApiResponse<Transaction>> {
    return apiRequest.get(`${API_ENDPOINTS.CREDIT.TRANSACTIONS}/details/${transactionId}`);
  }

  // Raise a dispute
  static async raiseDispute(disputeData: {
    transactionId: string;
    reason: string;
    description: string;
    attachments?: File[];
  }): Promise<ApiResponse<Dispute>> {
    if (disputeData.attachments && disputeData.attachments.length > 0) {
      // Handle file uploads for dispute attachments
      const uploadPromises = disputeData.attachments.map(file =>
        apiRequest.upload('/upload/dispute-document', file)
      );
      
      const uploadResults = await Promise.all(uploadPromises);
      const documentUrls = uploadResults.map(result => result.data.url);
      
      return apiRequest.post(API_ENDPOINTS.CREDIT.DISPUTE, {
        ...disputeData,
        attachments: documentUrls,
      });
    }
    
    return apiRequest.post(API_ENDPOINTS.CREDIT.DISPUTE, disputeData);
  }

  // Get dispute status
  static async getDisputeStatus(disputeId: string): Promise<ApiResponse<Dispute>> {
    return apiRequest.get(`${API_ENDPOINTS.CREDIT.DISPUTE}/${disputeId}`);
  }

  // Get all disputes for a user
  static async getUserDisputes(userId: string): Promise<ApiResponse<Dispute[]>> {
    return apiRequest.get(`${API_ENDPOINTS.CREDIT.DISPUTE}?userId=${userId}`);
  }

  // Get card benefits
  static async getCardBenefits(cardType: string): Promise<ApiResponse<Benefit[]>> {
    return apiRequest.get(`${API_ENDPOINTS.CREDIT.BENEFITS}?cardType=${cardType}`);
  }

  // Make a payment
  static async makePayment(paymentData: {
    cardId: string;
    amount: number;
    paymentMethod: 'bank_transfer' | 'upi' | 'net_banking' | 'debit_card';
    accountDetails?: any;
  }): Promise<ApiResponse<Payment>> {
    return apiRequest.post(API_ENDPOINTS.CREDIT.PAYMENT, paymentData);
  }

  // Get payment history
  static async getPaymentHistory(cardId: string): Promise<ApiResponse<Payment[]>> {
    return apiRequest.get(`${API_ENDPOINTS.CREDIT.PAYMENT}/${cardId}/history`);
  }

  // Get statement
  static async getStatement(
    cardId: string,
    month: number,
    year: number
  ): Promise<ApiResponse<{ statementUrl: string; amount: number; dueDate: string }>> {
    return apiRequest.get(`${API_ENDPOINTS.CREDIT.PAYMENT}/${cardId}/statement?month=${month}&year=${year}`);
  }

  // Get reward points balance
  static async getRewardsBalance(cardId: string): Promise<ApiResponse<{
    points: number;
    cashback: number;
    tier: string;
    expiringPoints: { points: number; expiryDate: string }[];
  }>> {
    return apiRequest.get(`${API_ENDPOINTS.CREDIT.REWARDS}/${cardId}/balance`);
  }

  // Get available rewards for redemption
  static async getAvailableRewards(): Promise<ApiResponse<{
    categories: Array<{
      id: string;
      name: string;
      description: string;
      rewards: Array<{
        id: string;
        name: string;
        pointsRequired: number;
        value: number;
        image: string;
        description: string;
      }>;
    }>;
  }>> {
    return apiRequest.get(`${API_ENDPOINTS.CREDIT.REWARDS}/catalog`);
  }

  // Redeem rewards
  static async redeemRewards(redemptionData: {
    cardId: string;
    rewardId: string;
    pointsToRedeem: number;
    deliveryAddress?: any;
  }): Promise<ApiResponse<RewardRedemption>> {
    return apiRequest.post(API_ENDPOINTS.CREDIT.REWARDS, redemptionData);
  }

  // Get redemption history
  static async getRedemptionHistory(cardId: string): Promise<ApiResponse<RewardRedemption[]>> {
    return apiRequest.get(`${API_ENDPOINTS.CREDIT.REWARDS}/${cardId}/history`);
  }

  // Set spending alerts
  static async setSpendingAlerts(cardId: string, alerts: {
    dailyLimit?: number;
    monthlyLimit?: number;
    merchantCategory?: string[];
    internationalTransactions?: boolean;
  }): Promise<ApiResponse<{ alertId: string; status: string }>> {
    return apiRequest.post(`${API_ENDPOINTS.CREDIT.CARDS}/${cardId}/alerts`, alerts);
  }

  // Get spending insights
  static async getSpendingInsights(
    cardId: string,
    period: 'week' | 'month' | 'quarter' | 'year'
  ): Promise<ApiResponse<{
    totalSpent: number;
    categoryBreakdown: Array<{
      category: string;
      amount: number;
      percentage: number;
      trend: 'up' | 'down' | 'stable';
    }>;
    comparisonToPrevious: number;
    insights: string[];
    recommendations: string[];
  }>> {
    return apiRequest.get(`${API_ENDPOINTS.CREDIT.CARDS}/${cardId}/insights?period=${period}`);
  }
}