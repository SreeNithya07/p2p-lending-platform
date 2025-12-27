import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/client';

export default function BorrowerOffersPage() {
  const { requestId } = useParams();
  const [offers, setOffers] = useState([]);
  const [request, setRequest] = useState(null);

  useEffect(() => {
    if (requestId) {
      fetchRequest();
      fetchOffers();
    }
  }, [requestId]);

  const fetchRequest = async () => {
    try {
      const res = await api.get(`/requests/${requestId}`);
      setRequest(res.data);
    } catch (err) {
      console.error('Failed to fetch request', err);
    }
  };

  const fetchOffers = async () => {
    try {
      const res = await api.get(`/offers/byRequest/${requestId}`);
      setOffers(res.data);
    } catch (err) {
      console.error('Failed to fetch offers', err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">Offers for Your Request</h2>
        {request && (
          <div className="bg-white p-4 rounded shadow mb-4">
            <p className="font-medium">Request Amount: {request.amount}</p>
            <p className="text-sm text-gray-600">Requested Interest: {request.interestRate}%</p>
            <p className="text-sm">Status: {request.status}</p>
          </div>
        )}

        <div className="space-y-4">
          {offers.length === 0 && <p className="text-sm text-gray-600">No offers yet.</p>}
          {offers.map(o => (
            <div key={o.id} className="bg-white p-4 rounded shadow">
              <p className="font-medium">Lender: {o.lenderName}</p>
              <p className="text-sm text-gray-600">Email: {o.lenderEmail}</p>
              <p className="text-sm">Offered Amount: {o.amount}</p>
              <p className="text-sm">Interest Rate: {o.interestRate}%</p>
              <p className="text-sm">Rules: {o.rules}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
