import React from 'react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-500 to-purple-600">
      <nav className="flex justify-between items-center p-6 bg-white shadow">
        <h1 className="text-2xl font-bold">P2P Lending Platform</h1>
        <div className="space-x-4">
          <a href="/login" className="text-blue-600 hover:text-blue-800">Login</a>
          <a href="/signup" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Sign Up</a>
        </div>
      </nav>
      
      <div className="max-w-4xl mx-auto text-white pt-20">
        <h2 className="text-5xl font-bold mb-6">Connect Borrowers & Lenders</h2>
        <p className="text-xl mb-8">A secure peer-to-peer platform for lending and borrowing.</p>
        <a href="/signup" className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100">Get Started</a>
      </div>
    </div>
  );
}
