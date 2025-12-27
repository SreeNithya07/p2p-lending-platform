# 🚀 Quick Start Guide - Windows CMD/PowerShell

## Dependencies Installation ✅ COMPLETE

All dependencies have been successfully installed for:
- ✅ Backend (Node.js/Express)
- ✅ Frontend (React)
- ✅ Mobile (React Native)

## Next Steps

### 1. Configure Environment Variables

**Backend:**
```cmd
cd backend
copy .env.example .env
REM Edit .env with your settings
```

**Frontend:**
```cmd
cd frontend
copy .env.example .env
REM Edit .env with your settings
```

### 2. Start MongoDB

**Option A: Local MongoDB**
```cmd
REM If MongoDB is installed locally, start it
mongod
REM Or use MongoDB Compass to verify connection
```

**Option B: MongoDB Atlas (Cloud)**
- Create free cluster at: https://www.mongodb.com/cloud/atlas
- Get connection string
- Update MONGODB_URI in backend\.env

### 3. Start Services

Open **three separate terminals** from the project root directory:

**Terminal 1 - Backend (Port 5000):**
```cmd
cd backend
npm run dev
REM Or use: npm start
```

**Terminal 2 - Frontend (Port 3000):**
```cmd
cd frontend
npm run dev
REM Or use: npm start
```

**Terminal 3 - Mobile (Optional - Port 8081):**
```cmd
cd mobile
npm run android
REM Or: npm run ios
```

## Service URLs

| Service | URL | Status |
|---------|-----|--------|
| Backend API | http://localhost:5000 | Ready |
| Frontend | http://localhost:3000 | Ready |
| Mobile | http://localhost:8081 | Ready |

## 🔧 Troubleshooting

### Backend won't start
```cmd
cd backend
REM Clear cache
rmdir /s node_modules
npm install
npm run dev
```

### Frontend won't start
```cmd
cd frontend
rmdir /s node_modules
npm install
npm start
```

### Port already in use
```cmd
REM Windows - Kill process on port 3000
netstat -ano | findstr :3000
taskkill /PID [PID_NUMBER] /F

REM Or change port in React:
set PORT=3001 && npm start
```

## 📚 API Testing

Once backend is running, test the health endpoint:
```cmd
curl http://localhost:5000/api/health
REM Or use Postman/Insomnia to test
```

## 📝 Next Development Tasks

1. **Test Authentication Flow**
   - Register new user at http://localhost:3000/signup
   - Login at http://localhost:3000/login

2. **Database Models** - Already created:
   - User
   - LoanRequest
   - LenderOffer
   - Relation
   - Payment
   - Rating

3. **Remaining Features**
   - Matching algorithm
   - Payment processing
   - Chat functionality
   - Rating system
   - Admin dashboard

## ⚠️ Important Notes

- Always ensure MongoDB is running before starting backend
- Frontend requires backend to be running for API calls
- For development, React apps will auto-reload on code changes
- Node backend requires manual restart with `npm run dev`

## 🎯 Project Structure

```
p2p-lending-platform/
├── backend/         → Node.js/Express API (port 5000)
├── frontend/        → React web app (port 3000)
├── mobile/          → React Native app (port 8081)
└── shared/          → Shared utilities & types
```

Ready to start development! 🎉
