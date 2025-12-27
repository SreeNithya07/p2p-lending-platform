import React, { useState, useEffect } from 'react';
import api from '../api/client';

export default function LenderRequestsPage() {
  const [requests, setRequests] = useState([]);

  useEffect(() => { fetchRequests(); }, []);

  const fetchRequests = async () => {
    try {
      const res = await api.get('/requests');
      setRequests(res.data);
    } catch (err) {
      console.error('Failed to fetch requests', err);
    }
  };

  const makeOfferFor = (requestId) => {
    // navigate to lender dashboard with prefill param
    window.location.href = `/lender?prefillRequestId=${requestId}`;
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">Open Borrower Requests</h2>
        <div className="space-y-4">
          {requests.length === 0 && <p className="text-sm text-gray-600">No open requests.</p>}
          {requests.map(r => (
            <div key={r.id} className="bg-white p-4 rounded shadow flex justify-between items-center">
              <div>
                <p className="font-medium">{r.name} — {r.amount}</p>
                <p className="text-sm text-gray-600">Requested Interest: {r.interestRate}%</p>
                <p className="text-sm">Reason: {r.reason}</p>
              </div>
              <div>
                <button onClick={() => makeOfferFor(r.id)} className="bg-green-600 text-white px-3 py-2 rounded">Make Offer</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
