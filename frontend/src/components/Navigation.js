import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Navigation() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">
          P2P Lending
        </Link>

        <div className="flex gap-6 items-center">
          <Link to="/" className="hover:text-blue-200">
            Home
          </Link>
          <Link to="/dashboard" className="hover:text-blue-200">
            Dashboard
          </Link>
          {user?.email && (
            <>
              <span className="text-sm text-blue-200">
                {user.name || user.email}
              </span>
              <button
                onClick={logout}
                className="bg-red-600 px-4 py-2 rounded hover:bg-red-700"
              >
                Logout
              </button>
            </>
          )}
          {!user?.email && (
            <>
              <Link to="/login" className="bg-green-600 px-4 py-2 rounded hover:bg-green-700">
                Login
              </Link>
              <Link to="/signup" className="bg-yellow-600 px-4 py-2 rounded hover:bg-yellow-700">
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
