# P2P Lending & Borrowing Platform

A comprehensive peer-to-peer lending platform built with React, Node.js, supporting both web and mobile applications.

## 📋 Project Structure

```
p2p-lending-platform/
├── backend/          # Node.js/Express API server
├── frontend/         # React web application
├── mobile/           # React Native mobile app
├── shared/           # Shared utilities and types
└── .github/          # GitHub configuration
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v18+)
- npm (v9+)
- MongoDB (for backend)

### Installation

```bash
cd p2p-lending-platform
npm run setup
```

### Development

Start all services:
```bash
npm run dev
```

Or start individual services:
```bash
npm run backend    # Start Node.js backend (port 5000)
npm run frontend   # Start React web (port 3000)
npm run mobile     # Start React Native
```

## 📱 Features

### Core Functionality
- **User Authentication**: PAN card verification & user profile management
- **Role Selection**: Users can be borrowers or lenders
- **Loan Requests**: Borrowers can request loans with details
- **Lender Offers**: Lenders can make offers to borrowers
- **Smart Matching**: Automatic matching when both parties agree
- **In-app Chat**: Communication between matched users
- **Digital Agreements**: E-signature support for agreements
- **Payment Tracking**: Online payments via payment scanner
- **Dispute Resolution**: System for handling payment disputes
- **Rating & Reviews**: Trust and rating system
- **Notifications**: Real-time alerts for important events

### Security Features
- Encrypted PAN & financial data storage
- Role-based access control
- Payment verification logs
- Fraud & dispute monitoring
- Compliance with digital lending regulations

## 🗄️ Database Schema

### Collections
- Users
- LoanRequests
- LenderOffers
- Relations (Matched loans)
- Payments
- Agreements
- Ratings
- Disputes
- Notifications

## 🔗 API Endpoints

### Auth
- POST `/api/auth/register`
- POST `/api/auth/login`
- POST `/api/auth/verify-pan`

### Users
- GET `/api/users/profile`
- PUT `/api/users/profile`

### Loans
- POST `/api/loans/request`
- GET `/api/loans/requests`
- POST `/api/loans/offer`
- GET `/api/loans/offers`

### Relations
- GET `/api/relations`
- POST `/api/relations/match`

### Payments
- POST `/api/payments/process`
- GET `/api/payments/history`

## 🛠️ Tech Stack

### Backend
- Node.js + Express
- MongoDB + Mongoose
- JWT Authentication
- Bcrypt for password hashing
- Socket.io for real-time features

### Frontend (Web)
- React 18+
- Redux for state management
- Tailwind CSS for styling
- Axios for API calls

### Mobile
- React Native
- Redux for state management
- Native storage
- Axios for API calls

### Shared
- TypeScript for type safety
- Shared utilities and constants
- API types and interfaces

## 📝 Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/p2p-lending
JWT_SECRET=your_jwt_secret
BCRYPT_ROUNDS=10
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000
```

## 🔒 Security Considerations

- Always use HTTPS in production
- Implement rate limiting on sensitive endpoints
- Use secure session management
- Implement 2FA for sensitive operations
- Regular security audits
- Compliance with financial regulations

## 📦 Deployment

### Backend
- Deploy to Heroku, AWS, or similar services
- Use environment variables for secrets
- Set up MongoDB Atlas for cloud database

### Frontend
- Deploy to Vercel, Netlify, or AWS S3 + CloudFront
- Enable CI/CD pipeline

### Mobile
- Build for iOS and Android
- Distribute via App Store and Google Play

## 📄 License

MIT License

## 👥 Contributing

1. Create a feature branch
2. Make your changes
3. Submit a pull request

---

**Note**: This is a template structure. Customize based on specific requirements and compliance needs.
