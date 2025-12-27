import React, { useState, useEffect } from 'react';
import api from '../api/client';

export default function LenderDashboard() {
  const [user, setUser] = useState(null);
  const [offers, setOffers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ amount: '', interestRate: '', rules: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchProfile();
    // prefill from query param if present
    const params = new URLSearchParams(window.location.search);
    const pre = params.get('prefillRequestId');
    if (pre) setForm(f => ({ ...f, requestId: pre }));
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await api.get('/users/profile');
      setUser(res.data);
      fetchMyOffers(res.data._id || res.data.id || res.data.userId);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchMyOffers = async (lenderId) => {
    try {
      const res = await api.get(`/offers/mine?lenderId=${lenderId}`);
      setOffers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const submitOffer = async (e) => {
    e.preventDefault();
    if (!user) return;
    try {
      setSubmitting(true);
      const res = await api.post('/offers', {
        lenderId: user._id || user.id || user.userId,
        lenderName: user.name,
        lenderEmail: user.email,
        requestId: form.requestId || '',
        amount: form.amount,
        interestRate: form.interestRate,
        rules: form.rules,
      });
      // optimistic update: add new offer to top of list
      setOffers(prev => [res.data, ...prev]);
      setShowForm(false);
      setForm({ amount: '', interestRate: '', rules: '' });
      alert('Offer submitted successfully');
      // ensure server state is reflected
      try { fetchMyOffers(user._id || user.id || user.userId); } catch (e) { console.error('Refetch offers failed', e); }
      setSubmitting(false);
    } catch (err) {
      console.error('Submit offer failed', err);
      alert('Failed to submit offer');
      setSubmitting(false);
    }
  };

  const viewRequests = () => {
    window.location.href = '/lender?view=requests';
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">Lender Dashboard</h2>
        {user && (
          <div className="bg-white p-4 rounded shadow mb-6">
            <p className="font-medium">Name: {user.name}</p>
            <p className="text-sm text-gray-600">Email: {user.email}</p>
          </div>
        )}

        <div className="mb-4">
          <button onClick={viewRequests} className="bg-blue-600 text-white px-4 py-2 rounded mr-2">View Borrower Requests</button>
          <button onClick={() => setShowForm(true)} className="bg-green-600 text-white px-4 py-2 rounded">Make an Offer</button>
        </div>

        {showForm && (
          <form onSubmit={submitOffer} className="bg-white p-4 rounded shadow mb-6">
            <div className="mb-2">
              <label className="block text-sm">Name</label>
              <input value={user?.name || ''} readOnly className="w-full border p-2 rounded bg-gray-100" />
            </div>
            <div className="mb-2">
              <label className="block text-sm">Email</label>
              <input value={user?.email || ''} readOnly className="w-full border p-2 rounded bg-gray-100" />
            </div>
            <div className="mb-2">
              <label className="block text-sm">Target Request ID (optional)</label>
              <input value={form.requestId || ''} onChange={e => setForm({...form, requestId: e.target.value})} className="w-full border p-2 rounded" />
            </div>
            <div className="mb-2">
              <label className="block text-sm">Loan Amount</label>
              <input value={form.amount} onChange={e => setForm({...form, amount: e.target.value})} className="w-full border p-2 rounded" required />
            </div>
            <div className="mb-2">
              <label className="block text-sm">Interest Rate (%)</label>
              <input value={form.interestRate} onChange={e => setForm({...form, interestRate: e.target.value})} className="w-full border p-2 rounded" required />
            </div>
            <div className="mb-2">
              <label className="block text-sm">Rules / Conditions</label>
              <textarea value={form.rules} onChange={e => setForm({...form, rules: e.target.value})} className="w-full border p-2 rounded" />
            </div>
            <div className="flex gap-2">
              <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">Submit Offer</button>
              <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 rounded border">Cancel</button>
            </div>
          </form>
        )}

        <h3 className="text-xl font-semibold mb-2">Your Past Offers</h3>
        <div className="space-y-4">
          {offers.length === 0 && <p className="text-sm text-gray-600">No offers yet.</p>}
          {offers.map(o => (
            <div key={o.id} className="bg-white p-4 rounded shadow">
              <div className="flex justify-between">
                <div>
                  <p className="font-medium">Amount: {o.amount}</p>
                  <p className="text-sm text-gray-600">Interest: {o.interestRate}%</p>
                  <p className="text-sm">Status: {o.status}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
