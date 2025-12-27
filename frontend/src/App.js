import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './redux/store';
import Navigation from './components/Navigation';

// Pages
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import SignUpPage from './pages/SignUpPage';
import DashboardPage from './pages/DashboardPage';
import BorrowerDashboard from './pages/BorrowerDashboard';
import LenderDashboard from './pages/LenderDashboard';
import BorrowerOffersPage from './pages/BorrowerOffersPage';
import LenderRequestsPage from './pages/LenderRequestsPage';

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Navigation />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/borrower" element={<BorrowerDashboard />} />
          <Route path="/borrower/offers/:requestId" element={<BorrowerOffersPage />} />
          <Route path="/lender" element={<LenderDashboard />} />
          <Route path="/lender/requests" element={<LenderRequestsPage />} />
        </Routes>
      </BrowserRouter>
    </Provider>
  );
}

export default App;
