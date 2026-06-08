import { useEffect, useState } from 'react';
import axios from 'axios';
import Header from '../../components/Header';

export default function AdminAnalytics() {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    axios.get(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'}/api/analytics/overview`, { withCredentials: true })
      .then(r => setStats(r.data))
      .catch(() => setStats(null));
  }, []);

  return (
    <div>
      <Header />
      <main className="max-w-6xl mx-auto p-6">
        <h1 className="text-3xl font-semibold">Business Intelligence</h1>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="bg-white shadow rounded p-5">
            <p className="text-sm text-gray-500">Revenue</p>
            <p className="text-3xl font-bold">${stats?.totalRevenue?.toFixed(2) || '0.00'}</p>
          </div>
          <div className="bg-white shadow rounded p-5">
            <p className="text-sm text-gray-500">Orders</p>
            <p className="text-3xl font-bold">{stats?.orders || 0}</p>
          </div>
          <div className="bg-white shadow rounded p-5">
            <p className="text-sm text-gray-500">Repeat Customers</p>
            <p className="text-3xl font-bold">{stats?.repeatCustomers || 0}</p>
          </div>
        </div>
      </main>
    </div>
  );
}
