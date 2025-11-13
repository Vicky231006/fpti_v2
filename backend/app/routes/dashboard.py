from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.routes.auth import get_current_user

router = APIRouter(prefix="/api/v1/dashboard", tags=["dashboard"])


@router.get("/stats")
async def get_dashboard_stats(
    current_user = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Get hero stats for dashboard."""
    try:
        # TODO: Implement dashboard stats calculation
        return {
            "total_income": 50000,
            "total_spent": 30000,
            "percentage_of_income": 60,
            "recommended_budget": 45000,
            "current_savings": 20000,
            "percentage_of_goal": 50,
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/alerts")
async def get_alerts(
    current_user = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Get active alerts."""
    try:
        # TODO: Implement alerts logic
        return {"alerts": []}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/budget-progress")
async def get_budget_progress(
    month_year: str,
    current_user = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Get budget progress for a month."""
    try:
        from app.services.transaction_service import TransactionService
        progress = TransactionService.get_budget_progress(db, current_user.id, month_year)
        return {"items": progress}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
