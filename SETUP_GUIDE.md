# Setup and Installation Guide

## 🚀 Quick Start

### Prerequisites
- Node.js (v18+)
- npm (v9+)
- MongoDB (Local or Atlas)
- Git

### Step 1: Clone and Navigate
```bash
cd p2p-lending-platform
```

### Step 2: Setup Environment Variables

#### Backend
```bash
cd backend
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
```

#### Frontend
```bash
cd ../frontend
cp .env.example .env
# REACT_APP_API_URL should point to your backend (default: http://localhost:5000/api)
```

### Step 3: Install Dependencies

#### All at once (from root):
```bash
npm run setup
```

OR individually:

#### Backend
```bash
cd backend
npm install
```

#### Frontend
```bash
cd frontend
npm install
```

#### Mobile
```bash
cd mobile
npm install
```

### Step 4: Start Services

From root directory:

#### Start all services
```bash
npm run dev
```

#### Start individual services
```bash
# Terminal 1: Backend
npm run backend

# Terminal 2: Frontend
npm run frontend

# Terminal 3: Mobile
npm run mobile
```

## 📱 Service URLs

- **Backend API**: http://localhost:5000
- **Frontend (Web)**: http://localhost:3000
- **Mobile (Expo)**: http://localhost:8081

## 🗄️ Database Setup

### MongoDB Local
1. Install MongoDB Community
2. Start MongoDB service
3. Default connection string in .env: `mongodb://localhost:27017/p2p-lending`

### MongoDB Atlas (Cloud)
1. Create cluster at https://www.mongodb.com/cloud/atlas
2. Get connection string
3. Update MONGODB_URI in backend/.env

## 📁 Project Structure Reference

```
backend/
├── src/
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API endpoints
│   ├── controllers/      # Business logic
│   ├── middleware/       # Auth, validation
│   ├── services/         # Core services
│   ├── utils/            # Helper functions
│   └── config/           # Configuration
└── package.json

frontend/
├── src/
│   ├── components/       # Reusable components
│   ├── pages/            # Page components
│   ├── redux/            # State management
│   ├── api/              # API client
│   ├── styles/           # CSS/Tailwind
│   └── App.js            # Main component
└── package.json

mobile/
├── src/
│   ├── screens/          # Screen components
│   ├── api/              # API client
│   ├── redux/            # State management
│   └── navigation/       # Navigation config
└── package.json

shared/
├── constants.js          # Shared constants
└── validators.js         # Validation functions
```

## 🔧 Key Configuration Files

### Backend
- `.env`: Environment variables
- `src/index.js`: Server entry point
- `src/models/`: Database models

### Frontend
- `.env`: React environment variables
- `src/App.js`: Main component
- `tailwind.config.js`: Tailwind CSS config

### Mobile
- `app.json`: App configuration
- `App.js`: Main component
- `package.json`: Dependencies

## ⚠️ Important Notes

1. **JWT Secret**: Change the default JWT_SECRET in production
2. **Database**: Ensure MongoDB is running before starting backend
3. **CORS**: Frontend/Mobile URLs are configured in backend CORS settings
4. **Port Conflicts**: Ensure ports 5000, 3000, 8081 are available

## 🐛 Troubleshooting

### Backend won't start
- Check MongoDB connection: `mongosh` or MongoDB Compass
- Verify MONGODB_URI in .env
- Clear node_modules: `rm -rf node_modules && npm install`

### Frontend won't start
- Clear cache: `rm -rf node_modules package-lock.json && npm install`
- Check port 3000: `netstat -an | grep 3000` (Windows) or `lsof -i :3000` (Mac/Linux)

### Mobile issues
- For Expo: `npm install -g expo-cli` and `expo start`
- For React Native CLI: Follow official React Native docs

## 📚 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/verify-pan` - Verify PAN

### User Endpoints
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update profile
- `POST /api/users/switch-role` - Switch role

### Loan Endpoints
- `POST /api/loans/request` - Create loan request
- `GET /api/loans/requests` - Get loan requests
- `POST /api/loans/offer` - Create lender offer
- `GET /api/loans/offers` - Get lender offers

(More endpoints will be added as development progresses)

## 🎯 Next Steps

1. **Database Models**: All models are created in backend/src/models/
2. **Controllers**: Create business logic controllers for each feature
3. **Services**: Implement core services (matching, payment, etc.)
4. **Frontend Pages**: Build more feature pages
5. **Mobile Screens**: Add React Native screens
6. **Testing**: Add unit and integration tests
7. **Deployment**: Setup CI/CD pipeline

## 📞 Support

For issues or questions, refer to the main README.md or check documentation in each folder.
