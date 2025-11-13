from pydantic import BaseModel, EmailStr, Field
from typing import Optional, List
from datetime import date, datetime
from decimal import Decimal


# Authentication
class UserRegisterRequest(BaseModel):
    username: str = Field(..., min_length=3, max_length=50)
    email: EmailStr
    password: str = Field(..., min_length=8)
    full_name: Optional[str] = Field(None, min_length=1, max_length=100)
    phone: Optional[str] = Field(None, min_length=10, max_length=20)
    date_of_birth: Optional[date] = None


class UserLoginRequest(BaseModel):
    username: str
    password: str


class TokenResponse(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"


# User Profile
class UserProfileRequest(BaseModel):
    income_amount: Decimal
    income_period: str  # "daily", "weekly", "monthly"
    savings_goal_percentage: int = Field(..., ge=10, le=70)
    savings_aggressiveness: str  # "aggressive", "balanced", "passive"
    buffer_preference: str  # "low", "medium", "high"
    notification_preference: str  # "proactive", "standard", "minimal"


class UserProfileResponse(UserProfileRequest):
    id: int
    user_id: int
    
    class Config:
        from_attributes = True


# Financial Goals
class FinancialGoalRequest(BaseModel):
    goal_name: str = Field(..., min_length=1, max_length=100)
    goal_timeline: Optional[str] = None
    target_amount: Optional[Decimal] = None


class FinancialGoalResponse(FinancialGoalRequest):
    id: int
    user_id: int
    created_at: datetime
    
    class Config:
        from_attributes = True


# Transactions
class TransactionRequest(BaseModel):
    date: date
    description: str = Field(..., min_length=1, max_length=255)
    amount: Decimal = Field(..., gt=0)
    category: str = Field(..., min_length=1, max_length=50)
    subcategory: Optional[str] = None
    transaction_type: str  # "income", "expense"


class TransactionResponse(TransactionRequest):
    id: int
    user_id: int
    created_at: datetime
    
    class Config:
        from_attributes = True


class TransactionListResponse(BaseModel):
    items: List[TransactionResponse]
    total: int
    page: int
    limit: int
    pages: int


# Budget Recommendations
class BudgetRecommendationResponse(BaseModel):
    id: int
    category: str
    recommended_amount: Decimal
    actual_spent: Optional[Decimal] = None
    ai_reasoning: Optional[str] = None
    created_at: datetime
    
    class Config:
        from_attributes = True


class BudgetRecommendationsListResponse(BaseModel):
    month_year: str
    recommendations: List[BudgetRecommendationResponse]


# AI Insights
class AIInsightResponse(BaseModel):
    id: int
    insight_type: str
    category: Optional[str] = None
    insight_text: str
    severity: str
    is_read: bool
    created_at: datetime
    
    class Config:
        from_attributes = True


# Dashboard Stats
class HeroStatsResponse(BaseModel):
    total_income: Decimal
    total_spent: Decimal
    percentage_of_income: float
    recommended_budget: Decimal
    current_savings: Decimal
    percentage_of_goal: float


class SpendingCategoryResponse(BaseModel):
    name: str
    amount: Decimal
    percentage: float
    color: str


class SpendingBreakdownResponse(BaseModel):
    categories: List[SpendingCategoryResponse]
    total_spent: Decimal


class BudgetProgressResponse(BaseModel):
    name: str
    spent: Decimal
    budget: Decimal
    percentage: float
    status: str  # "on_track", "warning", "exceeded"


class BudgetProgressListResponse(BaseModel):
    items: List[BudgetProgressResponse]


class AlertResponse(BaseModel):
    type: str
    severity: str
    message: str
    action: Optional[str] = None


class AlertsListResponse(BaseModel):
    alerts: List[AlertResponse]


# AI Chatbot
class ChatMessageRequest(BaseModel):
    message: str = Field(..., min_length=1)
    conversation_id: Optional[str] = None


class ChatMessageResponse(BaseModel):
    message: str
    response: str
    model_used: str
    created_at: datetime
    
    class Config:
        from_attributes = True


# Onboarding
class OnboardingAnalysisRequest(BaseModel):
    pass  # Trigger analysis endpoint


class OnboardingAnalysisResponse(BaseModel):
    budget_recommendations: List[BudgetRecommendationResponse]
    savings_opportunities: List[str]
    spending_patterns: List[str]
