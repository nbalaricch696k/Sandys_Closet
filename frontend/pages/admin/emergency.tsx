import { useEffect, useState } from 'react';
import axios from 'axios';
import Header from '../../components/Header';

export default function AdminEmergency() {
  const [control, setControl] = useState<any>(null);

  useEffect(() => {
    axios.get(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'}/api/emergency`).then(r => setControl(r.data.control)).catch(() => setControl(null));
  }, []);

  return (
    <div>
      <Header />
      <main className="max-w-6xl mx-auto p-6">
        <h1 className="text-3xl font-semibold">Emergency Store Controls</h1>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {['pauseCheckout', 'pauseOrders', 'hideProducts', 'disablePayments', 'maintenanceMode'].map((flag) => (
            <div key={flag} className="bg-white rounded p-5 shadow">
              <p className="font-semibold">{flag}</p>
              <p className="mt-2 text-gray-500">{control?.[flag] ? 'Enabled' : 'Disabled'}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
