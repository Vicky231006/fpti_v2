from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.schemas.schemas import TransactionRequest, TransactionResponse, TransactionListResponse
from app.services.transaction_service import TransactionService
from app.routes.auth import get_current_user
from datetime import date
from typing import Optional

router = APIRouter(prefix="/api/v1/transactions", tags=["transactions"])


@router.get("", response_model=TransactionListResponse)
async def get_transactions(
    page: int = Query(1, ge=1),
    limit: int = Query(50, ge=1, le=100),
    category: Optional[str] = None,
    start_date: Optional[date] = None,
    end_date: Optional[date] = None,
    current_user = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Get paginated transactions for the current user."""
    try:
        transactions, total = TransactionService.get_transactions(
            db, current_user.id, page, limit, category, start_date, end_date
        )
        
        pages = (total + limit - 1) // limit
        
        return {
            "items": transactions,
            "total": total,
            "page": page,
            "limit": limit,
            "pages": pages,
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("", response_model=TransactionResponse)
async def create_transaction(
    transaction_data: TransactionRequest,
    current_user = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Create a new transaction."""
    try:
        transaction = TransactionService.create_transaction(
            db, current_user.id, transaction_data
        )
        return transaction
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/breakdown", response_model=dict)
async def get_spending_breakdown(
    month_year: Optional[str] = None,
    current_user = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Get spending breakdown by category."""
    try:
        breakdown = TransactionService.get_spending_breakdown(
            db, current_user.id, month_year
        )
        return breakdown
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
