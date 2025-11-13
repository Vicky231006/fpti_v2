# SaveMore - AI-Powered Budgeting Assistant

A modern, AI-driven budgeting platform that helps users create realistic budgets, track spending patterns, and receive proactive financial guidance.

## Project Structure

```
savemore/
├── frontend/                 # React 18+ frontend
│   ├── src/
│   │   ├── components/      # React components
│   │   │   ├── onboarding/  # Onboarding flow components
│   │   │   ├── dashboard/   # Dashboard components
│   │   │   └── shared/      # Shared components
│   │   ├── pages/           # Page components
│   │   ├── api/             # API client
│   │   ├── hooks/           # Custom React hooks
│   │   ├── context/         # React Context
│   │   ├── utils/           # Utility functions
│   │   └── styles/          # Global styles
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   └── tailwind.config.js
│
├── backend/                  # FastAPI backend
│   ├── app/
│   │   ├── models/          # SQLAlchemy models
│   │   ├── routes/          # API routes
│   │   ├── schemas/         # Pydantic schemas
│   │   ├── services/        # Business logic
│   │   ├── utils/           # Utility functions
│   │   ├── core/            # Core configuration
│   │   │   ├── config.py
│   │   │   ├── security.py
│   │   │   └── database.py
│   │   └── main.py          # FastAPI application
│   ├── migrations/          # Database migrations
│   ├── tests/               # Unit & integration tests
│   ├── pyproject.toml
│   └── .env.example
│
└── docs/                     # Documentation

```

## Tech Stack

### Frontend
- **Framework**: React 18+
- **Styling**: Tailwind CSS
- **Animation**: Framer Motion
- **Form Handling**: React Hook Form + Zod
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Build Tool**: Vite

### Backend
- **Framework**: FastAPI
- **Database**: MySQL 8.0+
- **ORM**: SQLAlchemy
- **Authentication**: JWT Tokens
- **AI Integration**: Google Gemini API
- **Data Processing**: Pandas

## Getting Started

### Prerequisites
- Node.js 18+ (for frontend)
- Python 3.10+ (for backend)
- MySQL 8.0+

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend will be available at `http://localhost:5173`

### Backend Setup

```bash
cd backend
pip install -r requirements.txt
# or with poetry
poetry install

# Set up environment variables
cp .env.example .env
# Edit .env with your configuration

# Run migrations
alembic upgrade head

# Start the server
uvicorn app.main:app --reload
```

The API will be available at `http://localhost:8000`

## API Documentation

Once the backend is running, visit `http://localhost:8000/api/v1/docs` for interactive Swagger documentation.

## Database Schema

The application uses MySQL with 7 main tables:
- `users` - User account information
- `user_profiles` - User preferences and settings
- `financial_goals` - Financial goals for each user
- `transactions` - Income and expense transactions
- `budget_recommendations` - AI-generated budget recommendations
- `ai_insights` - Insights and alerts for users
- `chat_history` - Chat history with AI assistant

## Key Features

1. **Onboarding Flow** (8 steps)
   - User registration and profile setup
   - Income and savings goal configuration
   - Savings personality assessment
   - Transaction import (CSV or manual)
   - AI analysis and budget generation

2. **Dashboard**
   - Hero stats card (income, spending, budget, savings)
   - Spending breakdown by category
   - Category detail modal with AI insights
   - Smart alerts system
   - Budget progress tracking
   - AI chatbot integration
   - Financial journey timeline

3. **AI Features**
   - Budget recommendations based on spending patterns
   - Category-specific savings suggestions
   - Conversational AI assistant
   - Proactive alerts for overspending

## Environment Variables

### Frontend (.env)
```
VITE_API_BASE_URL=http://localhost:8000/api/v1
VITE_APP_NAME=SaveMore
```

### Backend (.env)
```
DATABASE_URL=mysql+pymysql://root:password@localhost:3306/savemore_db
GEMINI_API_KEY=your-api-key
SECRET_KEY=your-secret-key
```

## Development Workflow

### Code Quality
- Frontend: ESLint, Prettier, TypeScript
- Backend: Black, Flake8, MyPy

### Testing
- Frontend: Jest + React Testing Library
- Backend: Pytest

### Deployment
- Frontend: Vercel/Netlify
- Backend: Railway/Render
- Database: PlanetScale/AWS RDS

## Project Phases

### Phase 1 (MVP)
- User authentication
- Complete onboarding flow
- Dashboard with basic stats
- Transaction management
- Initial AI analysis

### Phase 2
- Category detail insights
- Advanced alerts system
- AI chatbot
- Error handling and edge cases

### Phase 3
- Bank account integration
- Mobile app
- Advanced features (forecasting, challenges)

## Security

- JWT-based authentication with 15-min access tokens
- bcrypt password hashing with salt rounds = 12
- Rate limiting (100 requests/minute)
- CORS protection
- SQL injection prevention via SQLAlchemy ORM

## Contributing

1. Create a feature branch
2. Make your changes
3. Run tests and linting
4. Submit a pull request

## License

MIT License - See LICENSE file for details
