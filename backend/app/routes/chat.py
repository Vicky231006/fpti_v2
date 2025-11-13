from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.schemas.schemas import ChatMessageRequest
from app.services.ai_service import AIService
from app.routes.auth import get_current_user

router = APIRouter(prefix="/api/v1/chat", tags=["chat"])


@router.post("/message")
async def send_message(
    request: ChatMessageRequest,
    current_user = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Send message to AI chatbot."""
    try:
        ai_service = AIService()
        
        # TODO: Get user context from database
        user_context = {
            "income": "₹50,000/month",
            "savings": "₹10,000",
            "goal": "Emergency fund",
            "top_spending": "Food (₹15k), Shopping (₹12k)",
            "budget_status": "Overspent on food by ₹3,000",
        }
        
        response = await ai_service.chat_with_assistant(request.message, user_context)
        
        if not response:
            raise HTTPException(status_code=503, detail="AI service temporarily unavailable")
        
        return {
            "message": request.message,
            "response": response,
            "model_used": "gemini-pro",
        }
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
