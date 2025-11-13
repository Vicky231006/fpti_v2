from sqlalchemy import Column, Integer, String, DECIMAL, Date, DateTime, Enum, Boolean, ForeignKey, TEXT, Index
from sqlalchemy.orm import relationship
from datetime import datetime
import enum
from app.core.database import Base


class User(Base):
    """User model."""
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(50), unique=True, index=True, nullable=False)
    email = Column(String(100), unique=True, index=True, nullable=False)
    password_hash = Column(String(255), nullable=False)
    full_name = Column(String(100), nullable=False)
    phone = Column(String(20), nullable=False)
    date_of_birth = Column(Date, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relationships
    profile = relationship("UserProfile", back_populates="user", uselist=False, cascade="all, delete-orphan")
    goals = relationship("FinancialGoal", back_populates="user", cascade="all, delete-orphan")
    transactions = relationship("Transaction", back_populates="user", cascade="all, delete-orphan")
    budget_recommendations = relationship("BudgetRecommendation", back_populates="user", cascade="all, delete-orphan")
    ai_insights = relationship("AIInsight", back_populates="user", cascade="all, delete-orphan")
    chat_history = relationship("ChatHistory", back_populates="user", cascade="all, delete-orphan")


class UserProfile(Base):
    """User profile and preferences."""
    __tablename__ = "user_profiles"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    income_amount = Column(DECIMAL(10, 2), nullable=False)
    income_period = Column(Enum("daily", "weekly", "monthly", name="income_period"), nullable=False)
    savings_goal_percentage = Column(Integer, nullable=False)
    savings_aggressiveness = Column(Enum("aggressive", "balanced", "passive", name="savings_aggressiveness"), nullable=False)
    buffer_preference = Column(Enum("low", "medium", "high", name="buffer_preference"), nullable=False)
    notification_preference = Column(Enum("proactive", "standard", "minimal", name="notification_preference"), nullable=False)
    
    # Relationships
    user = relationship("User", back_populates="profile")


class FinancialGoal(Base):
    """Financial goals for users."""
    __tablename__ = "financial_goals"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    goal_name = Column(String(100), nullable=False)
    goal_timeline = Column(String(50), nullable=True)
    target_amount = Column(DECIMAL(10, 2), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Relationships
    user = relationship("User", back_populates="goals")


class Transaction(Base):
    """User transactions."""
    __tablename__ = "transactions"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    date = Column(Date, nullable=False)
    description = Column(String(255), nullable=False)
    amount = Column(DECIMAL(10, 2), nullable=False)
    category = Column(String(50), nullable=False)
    subcategory = Column(String(50), nullable=True)
    transaction_type = Column(Enum("income", "expense", name="transaction_type"), nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Indexes
    __table_args__ = (
        Index("idx_user_date", "user_id", "date"),
        Index("idx_category", "category"),
    )
    
    # Relationships
    user = relationship("User", back_populates="transactions")


class BudgetRecommendation(Base):
    """AI-generated budget recommendations."""
    __tablename__ = "budget_recommendations"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    month_year = Column(String(7), nullable=False)
    category = Column(String(50), nullable=False)
    recommended_amount = Column(DECIMAL(10, 2), nullable=False)
    actual_spent = Column(DECIMAL(10, 2), nullable=True)
    ai_reasoning = Column(TEXT, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Relationships
    user = relationship("User", back_populates="budget_recommendations")


class AIInsight(Base):
    """AI-generated insights and alerts."""
    __tablename__ = "ai_insights"
    
    class InsightType(str, enum.Enum):
        suggestion = "suggestion"
        alert = "alert"
        milestone = "milestone"
    
    class Severity(str, enum.Enum):
        low = "low"
        medium = "medium"
        high = "high"
        positive = "positive"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    insight_type = Column(Enum(InsightType), nullable=False)
    category = Column(String(50), nullable=True)
    insight_text = Column(TEXT, nullable=False)
    severity = Column(Enum(Severity), nullable=False)
    is_read = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Relationships
    user = relationship("User", back_populates="ai_insights")


class ChatHistory(Base):
    """Chat history with AI assistant."""
    __tablename__ = "chat_history"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    message = Column(TEXT, nullable=False)
    response = Column(TEXT, nullable=False)
    model_used = Column(String(50), nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Relationships
    user = relationship("User", back_populates="chat_history")
