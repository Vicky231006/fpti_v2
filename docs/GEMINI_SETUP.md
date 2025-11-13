# Google Gemini API Setup

## Prerequisites
- Google Cloud Account
- Google Cloud Project

## Steps

1. **Create Google Cloud Project**
   - Go to https://console.cloud.google.com
   - Create a new project

2. **Enable Generative AI API**
   - Navigate to "APIs & Services"
   - Search for "Generative Language API"
   - Click "Enable"

3. **Create API Key**
   - Go to "Credentials"
   - Click "Create Credentials" > "API Key"
   - Copy the API key

4. **Update Environment**
   - Add to `backend/.env`:
   ```
   GEMINI_API_KEY=your-api-key-here
   GEMINI_MODEL=gemini-pro
   ```

5. **Install Dependencies**
   ```bash
   pip install google-generativeai
   ```

## Usage in Application

The `AIService` class handles all Gemini API calls:

```python
from app.services.ai_service import AIService

ai_service = AIService()

# Analyze transactions
analysis = await ai_service.analyze_transactions(profile_data, transactions)

# Get category insights
insights = await ai_service.get_category_insights(
    category="Food",
    category_transactions=transactions,
    budget=12000,
    user_income=50000
)

# Chat with assistant
response = await ai_service.chat_with_assistant(
    user_message="How can I save more?",
    user_context={...}
)
```

## Error Handling

The service includes built-in error handling for:
- Rate limiting (503 errors)
- API timeouts
- Network failures

Fallback responses are provided when the API is unavailable.

## Cost Optimization

- Responses are cached for 24 hours
- Batch multiple queries when possible
- Only call AI for significant changes (>10% variance)

## Limits

- Free tier: 60 API calls per minute
- Paid tier: Higher limits available

Monitor usage in Google Cloud Console > APIs & Services > Quotas
