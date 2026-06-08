import { useEffect, useState } from 'react';
import axios from 'axios';
import Header from '../components/Header';

export default function WalletPage() {
  const [wallet, setWallet] = useState<any>(null);

  useEffect(() => {
    axios.get(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'}/api/wallet/balance`, { withCredentials: true })
      .then(r => setWallet(r.data))
      .catch(() => setWallet(null));
  }, []);

  return (
    <div>
      <Header />
      <main className="max-w-5xl mx-auto p-6">
        <h1 className="text-3xl font-semibold">Digital Wallet</h1>
        <p className="mt-2 text-gray-600">Manage store credit, loyalty rewards and gift balance.</p>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-6 bg-white shadow rounded">
            <p className="text-sm uppercase tracking-[0.2em] text-gray-500">Store Credit</p>
            <p className="mt-4 text-3xl font-bold text-primary">${wallet?.balance?.toFixed(2) || '0.00'}</p>
          </div>
          <div className="p-6 bg-white shadow rounded">
            <p className="text-sm uppercase tracking-[0.2em] text-gray-500">Loyalty Points</p>
            <p className="mt-4 text-3xl font-bold text-secondary">{wallet?.loyaltyPoints || 0}</p>
          </div>
          <div className="p-6 bg-white shadow rounded">
            <p className="text-sm uppercase tracking-[0.2em] text-gray-500">Gift & Promo Credits</p>
            <p className="mt-4 text-lg text-gray-700">Available in checkout</p>
          </div>
        </div>
      </main>
    </div>
  );
}
