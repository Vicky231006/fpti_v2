import google.generativeai as genai
from app.core.config import settings
from typing import Optional, List
import json
import logging

logger = logging.getLogger(__name__)


class AIService:
    """AI service for Google Gemini API integration."""
    
    def __init__(self):
        genai.configure(api_key=settings.GEMINI_API_KEY)
        self.model = genai.GenerativeModel(settings.GEMINI_MODEL)
    
    async def analyze_transactions(
        self, 
        profile_data: dict, 
        transactions: List[dict]
    ) -> Optional[dict]:
        """Analyze transactions and generate budget recommendations."""
        try:
            prompt = f"""You are a financial analysis AI. Analyze user data and provide structured budget recommendations in JSON format only.

User Profile:
- Income: {profile_data.get('income_amount')}/{profile_data.get('income_period')}
- Savings Goal: {profile_data.get('savings_goal_percentage')}%
- Savings Style: {profile_data.get('savings_aggressiveness')}
- Buffer Preference: {profile_data.get('buffer_preference')}

Transactions (last 30 days):
{json.dumps(transactions, indent=2)}

Provide ONLY valid JSON with this structure:
{{
    "budget_recommendations": [
        {{
            "category": "string",
            "recommended_amount": number,
            "reasoning": "string"
        }}
    ],
    "savings_opportunities": ["string"],
    "spending_patterns": ["string"]
}}"""
            
            response = self.model.generate_content(prompt)
            
            # Parse JSON from response
            response_text = response.text
            
            # Try to extract JSON from the response
            start_idx = response_text.find("{")
            end_idx = response_text.rfind("}") + 1
            
            if start_idx != -1 and end_idx > start_idx:
                json_str = response_text[start_idx:end_idx]
                analysis = json.loads(json_str)
                return analysis
            
            logger.error(f"Failed to parse JSON from AI response: {response_text}")
            return None
            
        except Exception as e:
            logger.error(f"Error calling Gemini API: {str(e)}")
            return None
    
    async def get_category_insights(
        self, 
        category: str, 
        category_transactions: List[dict],
        budget: float,
        user_income: float
    ) -> Optional[List[str]]:
        """Get spending reduction suggestions for a category."""
        try:
            prompt = f"""You are a helpful financial coach. Provide 3-5 specific, actionable suggestions to reduce spending in the given category.

Category: {category}
Monthly Spend: {category_transactions}
Budget: {budget}
User Income: {user_income}
Transactions: {json.dumps(category_transactions, indent=2)}

Provide ONLY a JSON array of strings with actionable suggestions:
["suggestion 1", "suggestion 2", ...]"""
            
            response = self.model.generate_content(prompt)
            
            # Parse JSON array from response
            response_text = response.text
            start_idx = response_text.find("[")
            end_idx = response_text.rfind("]") + 1
            
            if start_idx != -1 and end_idx > start_idx:
                json_str = response_text[start_idx:end_idx]
                suggestions = json.loads(json_str)
                return suggestions
            
            return None
            
        except Exception as e:
            logger.error(f"Error in category insights: {str(e)}")
            return None
    
    async def chat_with_assistant(
        self,
        user_message: str,
        user_context: dict
    ) -> Optional[str]:
        """Chat with AI assistant for financial advice."""
        try:
            system_prompt = """You are SaveMore AI, a friendly personal financial assistant. 
Use the user's data to give personalized advice. Keep responses concise (3-4 sentences). 
Be positive and encouraging. Never mention exact technical details about your implementation."""
            
            context_str = f"""User Context:
- Income: {user_context.get('income')}
- Savings: {user_context.get('savings')}
- Goal: {user_context.get('goal')}
- Top Spending: {user_context.get('top_spending')}
- Budget Status: {user_context.get('budget_status')}"""
            
            prompt = f"""{system_prompt}

{context_str}

User Message: {user_message}

Provide a helpful financial response."""
            
            response = self.model.generate_content(prompt)
            return response.text
            
        except Exception as e:
            logger.error(f"Error in chatbot: {str(e)}")
            return None
