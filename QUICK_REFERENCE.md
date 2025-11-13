# SaveMore Project - Quick Reference Card

## 🎯 Project Overview
**SaveMore** - AI-powered budgeting assistant with React frontend, FastAPI backend, and Google Gemini integration.

## 📁 Key Directories

```
Frontend           Backend            Docs
├── src/           ├── app/           ├── API.md
├── components/    ├── models/        ├── DATABASE_SETUP.md
├── pages/         ├── routes/        ├── GEMINI_SETUP.md
├── hooks/         ├── services/      └── DEPLOYMENT.md
├── api/           ├── schemas/
└── styles/        └── core/
```

## 🚀 Getting Started (5 Minutes)

```bash
# Terminal 1: Backend
cd backend
pip install -r requirements.txt
cp .env.example .env
# Edit .env with MySQL credentials
python -m uvicorn app.main:app --reload

# Terminal 2: Frontend  
cd frontend
npm install
cp .env.example .env
npm run dev

# Open Browser
http://localhost:5173  # Frontend
http://localhost:8000  # Backend API
http://localhost:8000/api/v1/docs  # API Docs
```

## 🗄️ Database Setup

```bash
# Create database
mysql -u root -p
CREATE DATABASE savemore_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'savemore_user'@'localhost' IDENTIFIED BY 'savemore_password';
GRANT ALL PRIVILEGES ON savemore_db.* TO 'savemore_user'@'localhost';
FLUSH PRIVILEGES;
```

**Update**: `backend/.env` → `DATABASE_URL=mysql+pymysql://savemore_user:savemore_password@localhost:3306/savemore_db`

## 🔐 Key Configuration Files

| File | Purpose |
|------|---------|
| `frontend/vite.config.ts` | Vite build & dev server config |
| `frontend/tailwind.config.js` | Tailwind CSS theme |
| `backend/app/core/config.py` | Settings management |
| `backend/app/core/database.py` | DB connection |
| `backend/app/main.py` | FastAPI app setup |

## 📊 Database Tables (7)

```
users → user_profiles
   ↓
   ├→ financial_goals
   ├→ transactions
   ├→ budget_recommendations
   ├→ ai_insights
   └→ chat_history
```

## 🔌 API Endpoints (19 Total)

### Auth (2)
- `POST /api/v1/auth/register` - Register user
- `POST /api/v1/auth/login` - Login user

### Transactions (3)
- `GET /api/v1/transactions` - List transactions
- `POST /api/v1/transactions` - Create transaction
- `GET /api/v1/transactions/breakdown` - Spending by category

### Dashboard (3)
- `GET /api/v1/dashboard/stats` - Hero stats
- `GET /api/v1/dashboard/alerts` - Active alerts
- `GET /api/v1/dashboard/budget-progress` - Budget progress

### Chat (1)
- `POST /api/v1/chat/message` - Chat with AI

### Onboarding (7)
- `POST /api/v1/onboarding/profile` - Save profile
- `POST /api/v1/onboarding/goals` - Save goals
- `POST /api/v1/onboarding/transactions/upload` - Upload CSV
- `POST /api/v1/onboarding/transactions/manual` - Add manual
- `POST /api/v1/onboarding/analyze` - Analyze & recommend
- `GET /api/v1/dashboard/category/:name` - Category insights
- `GET /api/v1/health` - Health check

## 🎨 Design System

### Colors
- **Primary Accent**: `#3B82F6` (Blue)
- **Success**: `#10B981` (Green)
- **Warning**: `#F59E0B` (Amber)
- **Danger**: `#EF4444` (Red)
- **Dark BG**: `#000000`
- **Light BG**: `#FFFFFF`

### Typography
- **Font**: JetBrains Mono (monospace)
- **Hero**: 4rem
- **H1**: 2.5rem
- **H2**: 2rem
- **Body**: 1rem

### Effects
- **Glass**: `backdrop-blur-xl bg-white/5 border border-white/10`
- **Animations**: Framer Motion with spring physics
- **Transitions**: 300ms ease-out

## 📱 Responsive Breakpoints

- **Mobile**: < 640px (1 column)
- **Tablet**: 640px - 1024px (2 columns)
- **Desktop**: > 1024px (3 columns)

## 🔑 Environment Variables

### Frontend (.env)
```
VITE_API_BASE_URL=http://localhost:8000/api/v1
VITE_APP_NAME=SaveMore
```

### Backend (.env)
```
DATABASE_URL=mysql+pymysql://user:pass@localhost:3306/savemore_db
GEMINI_API_KEY=your-api-key
SECRET_KEY=your-secret-key
DEBUG=True
ENVIRONMENT=development
```

## 🧪 Testing Commands

```bash
# Frontend tests
npm run test

# Backend tests
pytest

# Code quality
npm run lint              # Frontend
black . && flake8 .      # Backend

# Type checking
npm run type-check       # Frontend
mypy .                   # Backend
```

## 📦 Dependencies at a Glance

### Frontend
- react@18, vite, typescript
- tailwindcss, framer-motion
- react-router-dom, axios
- react-hook-form, zod
- recharts (charts)

### Backend
- fastapi, uvicorn
- sqlalchemy, mysql-connector
- pydantic, python-jose
- google-generativeai
- pandas, pytest, alembic

## 🛠️ Development Workflow

```bash
# 1. Create feature branch
git checkout -b feature/my-feature

# 2. Make changes
# - Update components/models/routes
# - Write tests

# 3. Test locally
npm run dev       # Frontend
python -m uvicorn app.main:app --reload  # Backend

# 4. Run tests & lint
npm run lint && npm run type-check       # Frontend
black . && flake8 . && mypy .            # Backend

# 5. Commit & push
git add .
git commit -m "feat: add new feature"
git push origin feature/my-feature

# 6. Create Pull Request
```

## 🚢 Deployment Commands

```bash
# Frontend (Vercel/Netlify)
npm run build      # Creates dist/

# Backend (Railway/Render)
python -m uvicorn app.main:app --host 0.0.0.0 --port 8000

# Database migrations
alembic upgrade head
```

## 📚 Important Files to Know

| File | What it does |
|------|--------------|
| `README.md` | Project overview |
| `QUICKSTART.md` | 5-min setup guide |
| `SETUP_SUMMARY.md` | What's been created |
| `DEVELOPMENT_CHECKLIST.md` | Feature tracking |
| `docs/API.md` | API reference |
| `backend/app/models/models.py` | Database schema |
| `backend/app/main.py` | FastAPI app |
| `frontend/App.tsx` | Main React component |

## 🐛 Common Issues

| Issue | Solution |
|-------|----------|
| Port 5173 in use | Change in vite.config.ts or kill process |
| Port 8000 in use | Change in uvicorn command or kill process |
| DB connection error | Verify MySQL running, check DATABASE_URL |
| Module not found | Run `npm install` or `pip install -r requirements.txt` |
| Tables not created | Backend creates on startup, or `alembic upgrade head` |

## 💡 Tips

1. **Watch logs** - Both servers show errors/warnings
2. **API Docs** - Visit `http://localhost:8000/api/v1/docs` for interactive Swagger
3. **Database** - Use `mysql` CLI or tool like MySQL Workbench to inspect data
4. **Git** - Commit frequently with descriptive messages
5. **Tests** - Write tests as you code, not after
6. **Errors** - Check browser console (frontend) and terminal (backend)

## 📞 Support Resources

- **React**: https://react.dev
- **FastAPI**: https://fastapi.tiangolo.com
- **Tailwind**: https://tailwindcss.com
- **Vite**: https://vitejs.dev
- **SQLAlchemy**: https://sqlalchemy.org
- **Axios**: https://axios-http.com
- **Gemini API**: https://ai.google.dev

## ✅ Pre-Launch Checklist

- [ ] All features implemented from DEVELOPMENT_CHECKLIST.md
- [ ] Tests passing (80%+ coverage frontend, 85%+ backend)
- [ ] No console errors or warnings
- [ ] Database migrations applied
- [ ] Environment variables configured
- [ ] API documentation complete
- [ ] Performance benchmarks met
- [ ] Security audit passed
- [ ] Accessibility tested (WCAG 2.1)
- [ ] CI/CD pipeline working
- [ ] Deployment tested to staging
- [ ] Monitoring/logging configured
- [ ] Backup strategy in place

## 🎉 You're All Set!

Your SaveMore project foundation is complete and ready for development.

**Next Steps**:
1. Read QUICKSTART.md
2. Get servers running
3. Start implementing features using DEVELOPMENT_CHECKLIST.md
4. Follow the architecture and patterns established

**Happy coding! 🚀**

---
*SaveMore Project - Setup Complete*
*Last Updated: November 13, 2025*
