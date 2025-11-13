# Quick Start Guide

## One-Time Setup

### 1. Clone and Navigate
```bash
cd fpti_proj_v2
```

### 2. Database Setup
```bash
# Install MySQL (if not already installed)
# Windows: Download from https://dev.mysql.com/downloads/mysql/
# macOS: brew install mysql
# Linux: sudo apt-get install mysql-server

# Start MySQL service
# Windows: net start MySQL80 (or your version)
# macOS: brew services start mysql
# Linux: sudo systemctl start mysql

# Create database
mysql -u root -p
CREATE DATABASE savemore_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'savemore_user'@'localhost' IDENTIFIED BY 'savemore_password';
GRANT ALL PRIVILEGES ON savemore_db.* TO 'savemore_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

### 3. Backend Setup
```bash
cd backend

# Create virtual environment (optional but recommended)
python -m venv venv
# On Windows: venv\Scripts\activate
# On macOS/Linux: source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
# or with poetry: poetry install

# Set up environment
cp .env.example .env
# Edit .env with your configuration

# Create database tables
# (Tables are created automatically when the app starts)

# Start the server
python -m uvicorn app.main:app --reload
# Or: uvicorn app.main:app --reload
```

Backend will be running at `http://localhost:8000`

### 4. Frontend Setup
```bash
cd ../frontend

# Install dependencies
npm install

# Set up environment
cp .env.example .env
# Edit .env if needed

# Start development server
npm run dev
```

Frontend will be running at `http://localhost:5173`

## Daily Development

### Terminal 1 - Backend
```bash
cd backend
# If using venv: source venv/bin/activate (on Windows: venv\Scripts\activate)
python -m uvicorn app.main:app --reload
```

### Terminal 2 - Frontend
```bash
cd frontend
npm run dev
```

### Terminal 3 - Database (Optional)
```bash
# Monitor database or run migrations
cd backend
alembic current  # Check migrations
```

## Useful Commands

### Backend
```bash
# Create new migration
alembic revision --autogenerate -m "Add new table"

# Apply migrations
alembic upgrade head

# Run tests
pytest

# Lint code
black .
flake8 .
mypy .
```

### Frontend
```bash
# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint

# Type check
npm run type-check
```

## API Documentation

Once backend is running, open `http://localhost:8000/api/v1/docs`

## Common Issues

### MySQL Connection Error
- Ensure MySQL is running
- Check DATABASE_URL in .env matches your setup
- Default: `mysql+pymysql://savemore_user:savemore_password@localhost:3306/savemore_db`

### Port Already in Use
- Frontend (5173): Kill process or use different port in vite.config.ts
- Backend (8000): Kill process or use `uvicorn app.main:app --port 8001`

### Module Not Found (Frontend)
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again

### Module Not Found (Backend)
- Ensure virtual environment is activated
- Run `pip install -r requirements.txt` again

### Database Tables Not Created
- Backend automatically creates tables on startup
- If needed, manually run migrations: `alembic upgrade head`

## Environment Setup

### Get Google Gemini API Key
1. Go to https://console.cloud.google.com
2. Create new project
3. Enable "Generative Language API"
4. Create API Key
5. Add to `.env`: `GEMINI_API_KEY=your-key`

## Testing the System

### 1. Register a User
```bash
curl -X POST http://localhost:8000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "TestPassword123",
    "full_name": "Test User",
    "phone": "+91 98765 43210",
    "date_of_birth": "1995-05-15"
  }'
```

### 2. Login
```bash
curl -X POST http://localhost:8000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "password": "TestPassword123"
  }'
```

### 3. Get Dashboard Stats
```bash
curl -X GET http://localhost:8000/api/v1/dashboard/stats \
  -H "Authorization: Bearer {access_token}"
```

## Next Steps

1. **Frontend Development**
   - Complete onboarding flow components
   - Implement dashboard components
   - Add animations with Framer Motion

2. **Backend Development**
   - Implement remaining API endpoints
   - Add service layer logic
   - Integrate Google Gemini API

3. **Database**
   - Set up migrations with Alembic
   - Create sample data for testing
   - Set up backups

4. **Testing**
   - Write unit tests for services
   - Write integration tests for APIs
   - Set up E2E tests for user flows

5. **Deployment**
   - Configure CI/CD with GitHub Actions
   - Deploy frontend to Vercel
   - Deploy backend to Railway
   - Set up database on PlanetScale

## Support & Resources

- **Frontend**: React Router, Vite, Tailwind docs
- **Backend**: FastAPI, SQLAlchemy docs
- **Database**: MySQL documentation
- **AI**: Google Generative AI Python SDK
