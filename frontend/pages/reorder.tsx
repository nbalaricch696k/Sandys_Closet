import { useEffect, useState } from 'react';
import axios from 'axios';
import Header from '../components/Header';

export default function ReorderPage() {
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    axios.get(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'}/api/reorder/orders`, { withCredentials: true })
      .then(r => setOrders(r.data.orders))
      .catch(() => setOrders([]));
  }, []);

  const reorder = async (orderId: string) => {
    await axios.post(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'}/api/reorder/${orderId}`, {}, { withCredentials: true });
    alert('Reorder saved to cart');
  };

  return (
    <div>
      <Header />
      <main className="max-w-6xl mx-auto p-6">
        <h1 className="text-3xl font-semibold">One-Click Reorder</h1>
        <div className="mt-6 space-y-4">
          {orders.map(order => (
            <div key={order.id} className="p-4 bg-white shadow rounded-md">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold">Order #{order.id}</p>
                  <p className="text-sm text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
                <button onClick={() => reorder(order.id)} className="px-4 py-2 bg-primary text-white rounded">Reorder</button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
