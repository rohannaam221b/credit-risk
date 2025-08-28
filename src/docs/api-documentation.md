# CreditBot API Documentation

## Overview

The CreditBot API provides comprehensive endpoints for credit risk assessment, loan processing, and financial analytics. This RESTful API is designed for banking and financial institutions to integrate AI-driven credit services.

**Base URL:** `https://api.creditbot.com/v1`

**API Version:** v1

## Authentication

All API requests require authentication using API Key in the header:

```
X-API-Key: YOUR_API_KEY_HERE
X-API-Version: v1
Authorization: Bearer YOUR_JWT_TOKEN (for user-specific operations)
```

### Getting Started

1. **Sign up** for a CreditBot developer account
2. **Generate API keys** from the developer dashboard
3. **Test endpoints** using our sandbox environment
4. **Go live** with production credentials

## Rate Limiting

- **Standard Plan:** 1,000 requests per hour
- **Professional Plan:** 10,000 requests per hour
- **Enterprise Plan:** Custom limits

Rate limit headers are included in all responses:
```
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 999
X-RateLimit-Reset: 1640995200
```

## Response Format

All API responses follow a consistent format:

### Success Response
```json
{
  "success": true,
  "data": {
    // Response data
  },
  "message": "Operation completed successfully",
  "timestamp": "2024-01-15T10:30:00Z",
  "requestId": "req_abc123"
}
```

### Error Response
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input parameters",
    "details": {
      "field": "email",
      "reason": "Invalid email format"
    }
  },
  "timestamp": "2024-01-15T10:30:00Z",
  "requestId": "req_abc123"
}
```

## Error Codes

| Code | Description |
|------|-------------|
| `INVALID_API_KEY` | API key is missing or invalid |
| `UNAUTHORIZED` | Authentication required |
| `FORBIDDEN` | Insufficient permissions |
| `VALIDATION_ERROR` | Request validation failed |
| `NOT_FOUND` | Resource not found |
| `RATE_LIMIT_EXCEEDED` | Too many requests |
| `INTERNAL_ERROR` | Server error |
| `SERVICE_UNAVAILABLE` | Service temporarily unavailable |

---

## Credit Card Services

### Get User Credit Cards

**GET** `/credit/cards?userId={userId}`

Retrieve all credit cards for a specific user.

**Parameters:**
- `userId` (string, required): User ID

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "card_123",
      "cardNumber": "**** **** **** 1234",
      "cardType": "platinum",
      "status": "active",
      "creditLimit": 100000,
      "availableLimit": 85000,
      "expiryDate": "2026-12-31",
      "rewards": {
        "points": 15000,
        "cashback": 2500
      }
    }
  ]
}
```

### Apply for Credit Card

**POST** `/credit/application`

Submit a new credit card application.

**Request Body:**
```json
{
  "personalInfo": {
    "fullName": "John Doe",
    "dateOfBirth": "1990-01-01",
    "panNumber": "ABCDE1234F",
    "email": "john@example.com",
    "phone": "+91-9876543210"
  },
  "addressInfo": {
    "street": "123 Main St",
    "city": "Mumbai",
    "state": "Maharashtra",
    "zipCode": "400001",
    "country": "India"
  },
  "employmentInfo": {
    "type": "salaried",
    "company": "Tech Corp",
    "designation": "Software Engineer",
    "experience": 5,
    "monthlyIncome": 80000
  },
  "cardType": "platinum",
  "requestedLimit": 100000
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "app_123",
    "status": "submitted",
    "applicationDate": "2024-01-15T10:30:00Z",
    "expectedDecisionDate": "2024-01-20T00:00:00Z",
    "riskScore": 720,
    "requiredDocuments": [
      "salary_slip",
      "bank_statement",
      "identity_proof"
    ]
  }
}
```

### Check Application Status

**GET** `/credit/application/status/{applicationId}`

Check the status of a credit card application.

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "app_123",
    "status": "approved",
    "riskScore": 720,
    "approvedLimit": 80000,
    "cardDeliveryDate": "2024-01-25T00:00:00Z"
  }
}
```

---

## Loan Services

### Get Loan Types

**GET** `/loans/types`

Retrieve all available loan types.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "home_loan",
      "name": "Home Loan",
      "description": "Loans for purchasing or constructing residential property",
      "interestRate": {
        "min": 8.5,
        "max": 11.5
      },
      "tenure": {
        "min": 12,
        "max": 300
      },
      "loanAmount": {
        "min": 500000,
        "max": 10000000
      },
      "eligibilityCriteria": [
        "Minimum age: 21 years",
        "Maximum age: 65 years",
        "Minimum income: ₹30,000 per month"
      ]
    }
  ]
}
```

### Check Loan Eligibility

**POST** `/loans/eligibility`

Check eligibility for a specific loan type.

**Request Body:**
```json
{
  "loanType": "home_loan",
  "loanAmount": 2000000,
  "tenure": 240,
  "monthlyIncome": 80000,
  "existingEMIs": 15000
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "isEligible": true,
    "eligibleAmount": {
      "min": 1500000,
      "max": 2500000
    },
    "interestRate": 9.2,
    "emi": 18500,
    "factors": {
      "creditScore": 750,
      "incomeStability": "stable",
      "existingDebt": 15000,
      "repaymentHistory": "excellent"
    }
  }
}
```

### Apply for Loan

**POST** `/loans/application`

Submit a loan application.

**Request Body:**
```json
{
  "personalInfo": {
    "fullName": "Jane Smith",
    "dateOfBirth": "1985-05-15",
    "panNumber": "FGHIJ5678K",
    "email": "jane@example.com",
    "phone": "+91-9876543210"
  },
  "loanDetails": {
    "type": "home_loan",
    "amount": 2000000,
    "tenure": 240,
    "purpose": "Purchase of residential property"
  },
  "employmentInfo": {
    "type": "salaried",
    "monthlyIncome": 80000,
    "companyName": "ABC Corp",
    "experience": 8
  }
}
```

---

## Risk Assessment Services

### Get Credit Score

**GET** `/risk/score/{userId}`

Retrieve the current credit score for a user.

**Response:**
```json
{
  "success": true,
  "data": {
    "score": 750,
    "grade": "A",
    "category": "excellent",
    "factors": [
      {
        "factor": "Payment History",
        "impact": "positive",
        "weight": 35,
        "description": "Excellent payment history with no missed payments"
      },
      {
        "factor": "Credit Utilization",
        "impact": "positive",
        "weight": 30,
        "description": "Low credit utilization ratio of 15%"
      }
    ],
    "lastUpdated": "2024-01-15T00:00:00Z",
    "nextUpdate": "2024-02-15T00:00:00Z"
  }
}
```

### Get Risk Analysis

**GET** `/risk/analysis/{userId}`

Get comprehensive risk analysis for a user.

**Response:**
```json
{
  "success": true,
  "data": {
    "userId": "user_123",
    "overallRisk": "low",
    "riskScore": 750,
    "creditUtilization": 15,
    "paymentHistory": {
      "onTimePayments": 95,
      "latePayments": 2,
      "missedPayments": 0
    },
    "creditAge": 48,
    "debtToIncomeRatio": 25,
    "recommendations": [
      "Maintain current payment behavior",
      "Consider increasing credit limits to improve utilization ratio"
    ]
  }
}
```

### Perform Real-Time Risk Assessment

**POST** `/risk/analysis`

Perform real-time risk assessment for transactions or applications.

**Request Body:**
```json
{
  "userId": "user_123",
  "transactionData": {
    "amount": 50000,
    "merchantType": "electronics",
    "location": "Mumbai",
    "timeOfDay": "14:30"
  }
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "riskScore": 25,
    "riskLevel": "low",
    "confidence": 0.92,
    "factors": [
      {
        "factor": "Transaction Amount",
        "weight": 30,
        "contribution": 10,
        "description": "Amount within normal spending pattern"
      }
    ],
    "recommendations": [
      "Transaction approved",
      "Monitor for unusual patterns"
    ]
  }
}
```

---

## Analytics Services

### Get Dashboard Metrics

**GET** `/analytics/dashboard`

Retrieve dashboard metrics for portfolio overview.

**Response:**
```json
{
  "success": true,
  "data": {
    "totalCustomers": 125000,
    "totalCreditIssued": 5000000000,
    "totalLoansIssued": 8000000000,
    "defaultRate": 2.3,
    "averageCreditScore": 742,
    "portfolioRisk": "medium",
    "processingQueue": 127,
    "monthlyGrowth": 8.5
  }
}
```

---

## File Upload Services

### Upload Document

**POST** `/upload/document`

Upload documents for verification.

**Request:** Multipart form data
- `file`: Document file (PDF, JPG, PNG)
- `documentType`: Type of document
- `userId`: User ID

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "doc_123",
    "filename": "pan_card.pdf",
    "url": "https://storage.creditbot.com/documents/doc_123.pdf",
    "status": "uploaded",
    "extractedData": {
      "panNumber": "ABCDE1234F",
      "name": "John Doe",
      "dateOfBirth": "1990-01-01"
    }
  }
}
```

---

## Chat Services

### Send Message

**POST** `/chat/message`

Send a message to the AI chatbot.

**Request Body:**
```json
{
  "message": "I want to apply for a credit card",
  "sessionId": "session_123",
  "userId": "user_123",
  "context": {
    "currentStep": 1,
    "selectedService": "credit_cards"
  }
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "response": "Great! I can help you apply for a credit card. What type of card are you interested in?",
    "options": [
      "Classic/Standard",
      "Gold",
      "Platinum",
      "Titanium/Premium"
    ],
    "nextStep": 2,
    "context": {
      "selectedService": "credit_cards",
      "currentStep": 2
    }
  }
}
```

---

## Webhooks

CreditBot supports webhooks for real-time notifications.

### Webhook Events

| Event | Description |
|-------|-------------|
| `application.approved` | Credit/loan application approved |
| `application.rejected` | Credit/loan application rejected |
| `payment.due` | Payment due reminder |
| `risk.alert` | Risk threshold exceeded |
| `fraud.detected` | Suspicious activity detected |

### Webhook Payload Example

```json
{
  "event": "application.approved",
  "data": {
    "applicationId": "app_123",
    "userId": "user_123",
    "productType": "credit_card",
    "approvedAmount": 80000
  },
  "timestamp": "2024-01-15T10:30:00Z"
}
```

---

## SDKs and Libraries

### JavaScript/Node.js
```bash
npm install @creditbot/api-client
```

```javascript
import { CreditBotAPI } from '@creditbot/api-client';

const client = new CreditBotAPI({
  apiKey: 'your-api-key',
  environment: 'sandbox' // or 'production'
});

const creditScore = await client.risk.getCreditScore('user_123');
```

### Python
```bash
pip install creditbot-api
```

```python
from creditbot_api import CreditBotClient

client = CreditBotClient(
    api_key='your-api-key',
    environment='sandbox'
)

credit_score = client.risk.get_credit_score('user_123')
```

---

## Testing

### Sandbox Environment

**Base URL:** `https://sandbox.api.creditbot.com/v1`

Use test API keys and sample data for development.

### Test Credit Scores
- `user_test_excellent`: Score 800+
- `user_test_good`: Score 700-799
- `user_test_fair`: Score 650-699
- `user_test_poor`: Score 500-649

### Postman Collection

Download our Postman collection: [CreditBot API Collection](https://api.creditbot.com/postman-collection.json)

---

## Support

- **Documentation:** [https://docs.creditbot.com](https://docs.creditbot.com)
- **API Status:** [https://status.creditbot.com](https://status.creditbot.com)
- **Support Email:** support@creditbot.com
- **Developer Forum:** [https://community.creditbot.com](https://community.creditbot.com)

## Changelog

### v1.2.0 (Latest)
- Added fraud detection endpoints
- Enhanced risk scoring algorithms
- Improved webhook reliability

### v1.1.0
- Added loan services
- Introduced real-time risk assessment
- Enhanced error handling

### v1.0.0
- Initial API release
- Credit card services
- Basic risk assessment