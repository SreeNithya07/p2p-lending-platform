import React, { useState, useEffect } from 'react';
import api from '../api/client';

export default function BorrowerDashboard() {
  const [user, setUser] = useState(null);
  const [requests, setRequests] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ amount: '', interestRate: '', reason: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await api.get('/users/profile');
      setUser(res.data);
      fetchMyRequests(res.data._id || res.data.id || res.data.userId);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchMyRequests = async (userId) => {
    try {
      const res = await api.get(`/requests/mine?userId=${userId}`);
      setRequests(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const submitRequest = async (e) => {
    e.preventDefault();
    if (!user) return;
    try {
      setSubmitting(true);
      const res = await api.post('/requests', {
        userId: user._id || user.id || user.userId,
        name: user.name,
        email: user.email,
        amount: form.amount,
        interestRate: form.interestRate,
        reason: form.reason,
      });
      // optimistic update: add to top of list
      setRequests(prev => [res.data, ...prev]);
      setShowForm(false);
      setForm({ amount: '', interestRate: '', reason: '' });
      // ensure server state is reflected
      try { fetchMyRequests(user._id || user.id || user.userId); } catch (e) { console.error('Refetch requests failed', e); }
      alert('Request submitted successfully');
      setSubmitting(false);
    } catch (err) {
      console.error('Submit request failed', err);
      alert('Failed to submit request');
      setSubmitting(false);
    }
  };

  const viewOffers = (requestId) => {
    window.location.href = `/borrower/offers/${requestId}`;
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">Borrower Dashboard</h2>
        {user && (
          <div className="bg-white p-4 rounded shadow mb-6">
            <p className="font-medium">Name: {user.name}</p>
            <p className="text-sm text-gray-600">Email: {user.email}</p>
          </div>
        )}

        <div className="mb-4">
          <button onClick={() => setShowForm(true)} className="bg-blue-600 text-white px-4 py-2 rounded mr-2">Request a Loan</button>
        </div>

        {showForm && (
          <form onSubmit={submitRequest} className="bg-white p-4 rounded shadow mb-6">
            <div className="mb-2">
              <label className="block text-sm">Name</label>
              <input value={user?.name || ''} readOnly className="w-full border p-2 rounded bg-gray-100" />
            </div>
            <div className="mb-2">
              <label className="block text-sm">Email</label>
              <input value={user?.email || ''} readOnly className="w-full border p-2 rounded bg-gray-100" />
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
              <label className="block text-sm">Reason for Loan (optional)</label>
              <textarea value={form.reason} onChange={e => setForm({...form, reason: e.target.value})} className="w-full border p-2 rounded" />
            </div>
            <div className="flex gap-2">
              <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">Submit</button>
              <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 rounded border">Cancel</button>
            </div>
          </form>
        )}

        <h3 className="text-xl font-semibold mb-2">Past Loan Requests</h3>
        <div className="space-y-4">
          {requests.length === 0 && <p className="text-sm text-gray-600">No requests yet.</p>}
          {requests.map(r => (
            <div key={r.id} className="bg-white p-4 rounded shadow">
              <div className="flex justify-between">
                <div>
                  <p className="font-medium">Amount: {r.amount}</p>
                  <p className="text-sm text-gray-600">Interest: {r.interestRate}%</p>
                  <p className="text-sm">Status: {r.status}</p>
                </div>
                <div className="flex flex-col gap-2">
                  <button onClick={() => viewOffers(r.id)} className="bg-indigo-600 text-white px-3 py-1 rounded text-sm">View Offers</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
