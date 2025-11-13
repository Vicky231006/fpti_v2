# Deployment Guide

## Frontend Deployment

### Vercel
1. Push code to GitHub
2. Visit https://vercel.com
3. Create new project from repository
4. Add environment variables:
   ```
   VITE_API_BASE_URL=https://api.savemore.com/api/v1
   ```
5. Deploy

### Netlify
1. Push code to GitHub
2. Visit https://netlify.com
3. New site from Git
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Add environment variables
7. Deploy

## Backend Deployment

### Railway
1. Push code to GitHub
2. Visit https://railway.app
3. Create new project
4. Connect GitHub repository
5. Add MySQL plugin
6. Add environment variables
7. Deploy

### Render
1. Push code to GitHub
2. Visit https://render.com
3. Create new Web Service
4. Connect GitHub
5. Build command: `pip install -r requirements.txt`
6. Start command: `uvicorn app.main:app --host 0.0.0.0 --port 8000`
7. Add environment variables
8. Deploy

## Database Deployment

### PlanetScale (MySQL)
1. Create account at https://planetscale.com
2. Create new database
3. Add users and get connection string
4. Update DATABASE_URL in backend .env

### AWS RDS
1. Create RDS MySQL instance
2. Configure security groups
3. Get connection endpoint
4. Update DATABASE_URL in backend .env

## CI/CD Pipeline

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: cd frontend && npm install && npm run build
      - run: npm run deploy

  backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-python@v2
        with:
          python-version: '3.10'
      - run: cd backend && pip install -r requirements.txt
      - run: npm run deploy
```

## Environment Variables

### Frontend
```
VITE_API_BASE_URL=https://api.production.com/api/v1
VITE_APP_NAME=SaveMore
```

### Backend
```
DATABASE_URL=mysql+pymysql://user:pass@host:3306/savemore_db
GEMINI_API_KEY=production-key
SECRET_KEY=strong-production-secret
DEBUG=False
ENVIRONMENT=production
```

## Monitoring

- **Error Tracking**: Sentry
- **Performance**: Google Analytics, Lighthouse
- **Uptime**: UptimeRobot
- **Logs**: Cloudwatch or ELK Stack

## Health Checks

Frontend health: `https://savemore.com/health`
Backend health: `https://api.savemore.com/api/v1/health`
