import React, { useState, useEffect } from 'react';
import api from '../api/client';
import { useNavigate } from 'react-router-dom';

export default function DashboardPage() {
  const [user, setUser] = useState(null);
  const [activeRole, setActiveRole] = useState('borrower');

  useEffect(() => {
    fetchUserProfile();
  }, []);

  const fetchUserProfile = async () => {
    try {
      const response = await api.get('/users/profile');
      setUser(response.data);
      setActiveRole(response.data.activeRole);
    } catch (err) {
      console.error('Failed to fetch profile:', err);
    }
  };

  const switchRole = async (role) => {
    try {
      await api.post('/users/switch-role', { role });
      setActiveRole(role);
    } catch (err) {
      console.error('Failed to switch role:', err);
    }
  };

  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow p-6">
        <h1 className="text-2xl font-bold">Dashboard</h1>
      </nav>

      <div className="max-w-6xl mx-auto p-6">
        {user && (
          <div className="bg-white p-6 rounded-lg shadow mb-6">
            <h2 className="text-2xl font-bold mb-4">Welcome, {user.name || 'User'}!</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-gray-600">Email: {user.email}</p>
                <p className="text-gray-600">Phone: {user.phoneNumber}</p>
              </div>
              <div>
                <p className="text-gray-600">Rating: {user.rating}/5</p>
                <p className="text-gray-600">Account Status: {user.isActive ? 'Active' : 'Inactive'}</p>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-6 mb-6">
          <button
            onClick={() => switchRole('borrower')}
            className={`p-6 rounded-lg text-center ${activeRole === 'borrower' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700'} shadow`}
          >
            <h3 className="text-xl font-bold mb-2">Borrower</h3>
            <p>Request loans and choose lender offers</p>
          </button>
          <button
            onClick={() => switchRole('lender')}
            className={`p-6 rounded-lg text-center ${activeRole === 'lender' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700'} shadow`}
          >
            <h3 className="text-xl font-bold mb-2">Lender</h3>
            <p>View borrower requests and make offers</p>
          </button>
        </div>

        {activeRole === 'borrower' && (
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-2xl font-bold mb-4">Borrower Features</h3>
            <div className="space-y-4">
              <button onClick={() => navigate('/borrower')} className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700">Request a Loan</button>
              <button onClick={() => navigate('/borrower')} className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700">View Lender Offers</button>
            </div>
          </div>
        )}

        {activeRole === 'lender' && (
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-2xl font-bold mb-4">Lender Features</h3>
            <div className="space-y-4">
              <button onClick={() => navigate('/lender')} className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700">View Borrower Requests</button>
              <button onClick={() => navigate('/lender')} className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700">Make an Offer</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
