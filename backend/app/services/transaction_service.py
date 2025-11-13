from sqlalchemy.orm import Session
from app.models.models import Transaction, BudgetRecommendation
from app.schemas.schemas import TransactionRequest
from decimal import Decimal
from datetime import datetime, date
from typing import List


class TransactionService:
    """Transaction service."""
    
    @staticmethod
    def create_transaction(db: Session, user_id: int, transaction_data: TransactionRequest) -> dict:
        """Create a new transaction."""
        transaction = Transaction(
            user_id=user_id,
            date=transaction_data.date,
            description=transaction_data.description,
            amount=transaction_data.amount,
            category=transaction_data.category,
            subcategory=transaction_data.subcategory,
            transaction_type=transaction_data.transaction_type,
        )
        
        db.add(transaction)
        db.commit()
        db.refresh(transaction)
        return transaction
    
    @staticmethod
    def get_transactions(
        db: Session, 
        user_id: int, 
        page: int = 1, 
        limit: int = 50,
        category: str = None,
        start_date: date = None,
        end_date: date = None
    ) -> tuple[List[Transaction], int]:
        """Get user transactions with pagination and filters."""
        query = db.query(Transaction).filter(Transaction.user_id == user_id)
        
        if category:
            query = query.filter(Transaction.category == category)
        if start_date:
            query = query.filter(Transaction.date >= start_date)
        if end_date:
            query = query.filter(Transaction.date <= end_date)
        
        total = query.count()
        transactions = query.order_by(Transaction.date.desc()).offset((page - 1) * limit).limit(limit).all()
        
        return transactions, total
    
    @staticmethod
    def get_spending_breakdown(db: Session, user_id: int, month_year: str = None) -> dict:
        """Get spending breakdown by category."""
        query = db.query(Transaction).filter(
            Transaction.user_id == user_id,
            Transaction.transaction_type == "expense"
        )
        
        if month_year:  # Format: "2024-01"
            year, month = month_year.split("-")
            query = query.filter(
                Transaction.date >= date(int(year), int(month), 1)
            )
        
        transactions = query.all()
        breakdown = {}
        total = Decimal(0)
        
        for transaction in transactions:
            category = transaction.category
            amount = transaction.amount
            
            if category not in breakdown:
                breakdown[category] = Decimal(0)
            
            breakdown[category] += amount
            total += amount
        
        return {
            "categories": breakdown,
            "total": total,
        }
    
    @staticmethod
    def get_budget_progress(db: Session, user_id: int, month_year: str) -> list:
        """Get budget progress for a month."""
        recommendations = db.query(BudgetRecommendation).filter(
            BudgetRecommendation.user_id == user_id,
            BudgetRecommendation.month_year == month_year,
        ).all()
        
        progress_list = []
        for rec in recommendations:
            spent = rec.actual_spent or Decimal(0)
            budget = rec.recommended_amount
            percentage = float((spent / budget * 100)) if budget > 0 else 0
            
            if percentage < 80:
                status = "on_track"
            elif percentage < 100:
                status = "warning"
            else:
                status = "exceeded"
            
            progress_list.append({
                "name": rec.category,
                "spent": spent,
                "budget": budget,
                "percentage": percentage,
                "status": status,
            })
        
        return progress_list
