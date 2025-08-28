import { apiRequest } from '../utils/http';
import { API_ENDPOINTS } from '../config';
import type {
  LoanType,
  LoanApplication,
  LoanApplicationRequest,
  LoanEligibility,
  ApiResponse,
  Document,
} from '../types';

export class LoanService {
  // Get all available loan types
  static async getLoanTypes(): Promise<ApiResponse<LoanType[]>> {
    return apiRequest.get(API_ENDPOINTS.LOANS.TYPES);
  }

  // Get specific loan type details
  static async getLoanTypeDetails(loanTypeId: string): Promise<ApiResponse<LoanType>> {
    return apiRequest.get(`${API_ENDPOINTS.LOANS.TYPES}/${loanTypeId}`);
  }

  // Check loan eligibility
  static async checkEligibility(eligibilityData: {
    loanType: string;
    loanAmount: number;
    tenure: number;
    monthlyIncome: number;
    existingEMIs: number;
    creditScore?: number;
  }): Promise<ApiResponse<LoanEligibility>> {
    return apiRequest.post(API_ENDPOINTS.LOANS.ELIGIBILITY, eligibilityData);
  }

  // Calculate EMI
  static async calculateEMI(calculationData: {
    principal: number;
    interestRate: number;
    tenure: number; // in months
    loanType?: string;
  }): Promise<ApiResponse<{
    emi: number;
    totalInterest: number;
    totalAmount: number;
    amortization: Array<{
      month: number;
      emi: number;
      principal: number;
      interest: number;
      balance: number;
    }>;
  }>> {
    return apiRequest.post(API_ENDPOINTS.LOANS.CALCULATOR, calculationData);
  }

  // Apply for a loan
  static async applyForLoan(applicationData: LoanApplicationRequest): Promise<ApiResponse<LoanApplication>> {
    return apiRequest.post(API_ENDPOINTS.LOANS.APPLICATION, applicationData);
  }

  // Get loan application status
  static async getApplicationStatus(applicationId: string): Promise<ApiResponse<LoanApplication>> {
    return apiRequest.get(`${API_ENDPOINTS.LOANS.STATUS}/${applicationId}`);
  }

  // Get all applications for a user
  static async getUserApplications(userId: string): Promise<ApiResponse<LoanApplication[]>> {
    return apiRequest.get(`${API_ENDPOINTS.LOANS.APPLICATION}?userId=${userId}`);
  }

  // Upload loan documents
  static async uploadDocument(
    applicationId: string,
    documentType: string,
    file: File
  ): Promise<ApiResponse<Document>> {
    return apiRequest.upload(
      `${API_ENDPOINTS.LOANS.DOCUMENTS}/${applicationId}`,
      file,
      { documentType }
    );
  }

  // Get required documents for loan type
  static async getRequiredDocuments(loanType: string): Promise<ApiResponse<{
    mandatory: Array<{
      type: string;
      name: string;
      description: string;
      formats: string[];
      maxSize: number;
    }>;
    optional: Array<{
      type: string;
      name: string;
      description: string;
      formats: string[];
      maxSize: number;
    }>;
  }>> {
    return apiRequest.get(`${API_ENDPOINTS.LOANS.DOCUMENTS}/required?loanType=${loanType}`);
  }

  // Get uploaded documents for application
  static async getApplicationDocuments(applicationId: string): Promise<ApiResponse<Document[]>> {
    return apiRequest.get(`${API_ENDPOINTS.LOANS.DOCUMENTS}/${applicationId}`);
  }

  // Delete uploaded document
  static async deleteDocument(documentId: string): Promise<ApiResponse<{ status: string }>> {
    return apiRequest.delete(`${API_ENDPOINTS.LOANS.DOCUMENTS}/document/${documentId}`);
  }

  // Get loan offers based on profile
  static async getLoanOffers(userId: string): Promise<ApiResponse<Array<{
    loanType: string;
    loanTypeName: string;
    maxAmount: number;
    minInterestRate: number;
    maxTenure: number;
    processingFee: number;
    features: string[];
    isPreApproved: boolean;
    validUntil: string;
  }>>> {
    return apiRequest.get(`${API_ENDPOINTS.LOANS.APPLICATION}/offers?userId=${userId}`);
  }

  // Accept loan offer
  static async acceptLoanOffer(
    offerId: string,
    acceptanceData: {
      loanAmount: number;
      tenure: number;
      interestRate: number;
    }
  ): Promise<ApiResponse<LoanApplication>> {
    return apiRequest.post(`${API_ENDPOINTS.LOANS.APPLICATION}/accept-offer`, {
      offerId,
      ...acceptanceData,
    });
  }

  // Get loan repayment schedule
  static async getRepaymentSchedule(loanId: string): Promise<ApiResponse<{
    loanDetails: {
      loanAmount: number;
      interestRate: number;
      tenure: number;
      emi: number;
      disbursementDate: string;
    };
    schedule: Array<{
      installmentNumber: number;
      dueDate: string;
      emi: number;
      principal: number;
      interest: number;
      balance: number;
      status: 'pending' | 'paid' | 'overdue';
      paidDate?: string;
    }>;
    summary: {
      totalPaid: number;
      remainingAmount: number;
      nextDueDate: string;
      overdueAmount: number;
    };
  }>> {
    return apiRequest.get(`${API_ENDPOINTS.LOANS.APPLICATION}/${loanId}/schedule`);
  }

  // Make loan payment
  static async makeLoanPayment(paymentData: {
    loanId: string;
    amount: number;
    paymentMethod: string;
    paymentType: 'regular' | 'partial_prepayment' | 'full_prepayment';
  }): Promise<ApiResponse<{
    paymentId: string;
    status: string;
    newBalance: number;
    nextDueDate: string;
  }>> {
    return apiRequest.post(`${API_ENDPOINTS.LOANS.APPLICATION}/payment`, paymentData);
  }

  // Get loan payment history
  static async getPaymentHistory(loanId: string): Promise<ApiResponse<Array<{
    paymentId: string;
    amount: number;
    paymentDate: string;
    paymentMethod: string;
    type: string;
    status: string;
    reference: string;
  }>>> {
    return apiRequest.get(`${API_ENDPOINTS.LOANS.APPLICATION}/${loanId}/payments`);
  }

  // Request loan foreclosure
  static async requestForeclosure(loanId: string): Promise<ApiResponse<{
    foreclosureAmount: number;
    charges: {
      prepaymentCharges: number;
      processingFee: number;
      other: number;
    };
    netAmount: number;
    validUntil: string;
  }>> {
    return apiRequest.post(`${API_ENDPOINTS.LOANS.APPLICATION}/${loanId}/foreclosure`);
  }

  // Get loan statement
  static async getLoanStatement(
    loanId: string,
    fromDate: string,
    toDate: string
  ): Promise<ApiResponse<{
    statementUrl: string;
    period: string;
    summary: {
      openingBalance: number;
      totalPaid: number;
      closingBalance: number;
      interestPaid: number;
      principalPaid: number;
    };
  }>> {
    return apiRequest.get(
      `${API_ENDPOINTS.LOANS.APPLICATION}/${loanId}/statement?fromDate=${fromDate}&toDate=${toDate}`
    );
  }

  // Get loan NOC (No Objection Certificate)
  static async getLoanNOC(loanId: string): Promise<ApiResponse<{
    nocUrl: string;
    issuedDate: string;
    validFrom: string;
    loanClosureDate: string;
  }>> {
    return apiRequest.get(`${API_ENDPOINTS.LOANS.APPLICATION}/${loanId}/noc`);
  }

  // Update loan application
  static async updateApplication(
    applicationId: string,
    updateData: Partial<LoanApplicationRequest>
  ): Promise<ApiResponse<LoanApplication>> {
    return apiRequest.patch(`${API_ENDPOINTS.LOANS.APPLICATION}/${applicationId}`, updateData);
  }

  // Cancel loan application
  static async cancelApplication(
    applicationId: string,
    reason: string
  ): Promise<ApiResponse<{ status: string }>> {
    return apiRequest.post(`${API_ENDPOINTS.LOANS.APPLICATION}/${applicationId}/cancel`, { reason });
  }

  // Get loan interest rates
  static async getInterestRates(): Promise<ApiResponse<Array<{
    loanType: string;
    category: string;
    rateType: 'fixed' | 'floating';
    interestRate: number;
    processingFee: number;
    minAmount: number;
    maxAmount: number;
    minTenure: number;
    maxTenure: number;
    effectiveDate: string;
  }>>> {
    return apiRequest.get(`${API_ENDPOINTS.LOANS.TYPES}/rates`);
  }

  // Schedule loan counselling session
  static async scheduleCounselling(schedulingData: {
    loanType: string;
    preferredDate: string;
    preferredTime: string;
    contactMethod: 'phone' | 'video' | 'in_person';
    questions?: string[];
  }): Promise<ApiResponse<{
    sessionId: string;
    scheduledDate: string;
    scheduledTime: string;
    counsellorName: string;
    meetingLink?: string;
    confirmationNumber: string;
  }>> {
    return apiRequest.post(`${API_ENDPOINTS.LOANS.APPLICATION}/counselling`, schedulingData);
  }
}