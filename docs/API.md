# API Endpoints Reference

## Authentication

### Register User
```
POST /api/v1/auth/register
Content-Type: application/json

{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "securepassword123",
  "full_name": "John Doe",
  "phone": "+91 98765 43210",
  "date_of_birth": "1995-05-15"
}

Response: 200 OK
{
  "user_id": 1,
  "access_token": "eyJ...",
  "refresh_token": "eyJ...",
  "token_type": "bearer"
}
```

### Login
```
POST /api/v1/auth/login
Content-Type: application/json

{
  "username": "johndoe",
  "password": "securepassword123"
}

Response: 200 OK
{
  "user_id": 1,
  "access_token": "eyJ...",
  "refresh_token": "eyJ...",
  "token_type": "bearer"
}
```

## Transactions

### Get Transactions
```
GET /api/v1/transactions?page=1&limit=50&category=Food&start_date=2024-01-01&end_date=2024-01-31
Authorization: Bearer {access_token}

Response: 200 OK
{
  "items": [
    {
      "id": 1,
      "user_id": 1,
      "date": "2024-01-15",
      "description": "Grocery shopping",
      "amount": "3500.00",
      "category": "Food",
      "subcategory": "Groceries",
      "transaction_type": "expense",
      "created_at": "2024-01-15T10:30:00"
    }
  ],
  "total": 50,
  "page": 1,
  "limit": 50,
  "pages": 1
}
```

### Create Transaction
```
POST /api/v1/transactions
Content-Type: application/json
Authorization: Bearer {access_token}

{
  "date": "2024-01-15",
  "description": "Coffee at cafe",
  "amount": "250.00",
  "category": "Food",
  "subcategory": "Dining",
  "transaction_type": "expense"
}

Response: 201 Created
```

### Get Spending Breakdown
```
GET /api/v1/transactions/breakdown?month_year=2024-01
Authorization: Bearer {access_token}

Response: 200 OK
{
  "categories": {
    "Food": "15000.00",
    "Transportation": "5000.00",
    "Entertainment": "8000.00"
  },
  "total": "28000.00"
}
```

## Dashboard

### Get Stats
```
GET /api/v1/dashboard/stats
Authorization: Bearer {access_token}

Response: 200 OK
{
  "total_income": "50000.00",
  "total_spent": "30000.00",
  "percentage_of_income": 60,
  "recommended_budget": "45000.00",
  "current_savings": "20000.00",
  "percentage_of_goal": 50
}
```

### Get Alerts
```
GET /api/v1/dashboard/alerts
Authorization: Bearer {access_token}

Response: 200 OK
{
  "alerts": [
    {
      "type": "overspending_warning",
      "severity": "high",
      "message": "You've spent 95% of your dining budget",
      "action": "View details"
    }
  ]
}
```

### Get Budget Progress
```
GET /api/v1/dashboard/budget-progress?month_year=2024-01
Authorization: Bearer {access_token}

Response: 200 OK
{
  "items": [
    {
      "name": "Food",
      "spent": "8000.00",
      "budget": "10000.00",
      "percentage": 80,
      "status": "on_track"
    }
  ]
}
```

## Chat

### Send Message
```
POST /api/v1/chat/message
Content-Type: application/json
Authorization: Bearer {access_token}

{
  "message": "How can I save more money?",
  "conversation_id": "optional-conv-id"
}

Response: 200 OK
{
  "message": "How can I save more money?",
  "response": "Based on your spending patterns, I recommend reducing dining out by 2-3 times per week...",
  "model_used": "gemini-pro"
}
```

## Onboarding

### Save Profile
```
POST /api/v1/onboarding/profile
Content-Type: application/json
Authorization: Bearer {access_token}

{
  "income_amount": "50000.00",
  "income_period": "monthly",
  "savings_goal_percentage": 25,
  "savings_aggressiveness": "balanced",
  "buffer_preference": "medium",
  "notification_preference": "standard"
}

Response: 201 Created
```

### Save Goals
```
POST /api/v1/onboarding/goals
Content-Type: application/json
Authorization: Bearer {access_token}

{
  "goals": [
    {
      "goal_name": "Emergency Fund",
      "goal_timeline": "6 months",
      "target_amount": "100000.00"
    }
  ]
}

Response: 201 Created
```

### Upload Transactions CSV
```
POST /api/v1/onboarding/transactions/upload
Content-Type: multipart/form-data
Authorization: Bearer {access_token}

file: bank_statement.csv
```

### Analyze Transactions
```
POST /api/v1/onboarding/analyze
Authorization: Bearer {access_token}

Response: 200 OK
{
  "budget_recommendations": [
    {
      "category": "Food",
      "recommended_amount": "12000.00",
      "reasoning": "Based on your last 30 days of spending..."
    }
  ],
  "savings_opportunities": [...],
  "spending_patterns": [...]
}
```

## Error Responses

### 400 Bad Request
```json
{
  "detail": "Invalid input data"
}
```

### 401 Unauthorized
```json
{
  "detail": "Not authenticated"
}
```

### 404 Not Found
```json
{
  "detail": "Resource not found"
}
```

### 503 Service Unavailable
```json
{
  "detail": "AI service temporarily unavailable"
}
```
