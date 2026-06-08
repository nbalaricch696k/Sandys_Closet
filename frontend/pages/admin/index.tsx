import Header from '../../components/Header';

export default function AdminDashboard() {
  return (
    <div>
      <Header />
      <main className="max-w-6xl mx-auto p-6">
        <h1 className="text-3xl font-semibold">Admin Mobile Dashboard</h1>
        <p className="mt-2 text-gray-600">Manage orders, inventory, customer messages and analytics from any device.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {['Orders', 'Analytics', 'Customers', 'Inventory', 'Content', 'Emergency Controls'].map((card) => (
            <div key={card} className="rounded-xl p-5 bg-white shadow hover:shadow-md transition">
              <p className="font-semibold">{card}</p>
              <p className="text-sm text-gray-500 mt-2">Quick access to {card.toLowerCase()} tools for mobile admin workflows.</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
