import { useRouter } from 'next/router';
import Header from '../../components/Header';
import ShopTheLook from '../../components/ShopTheLook';
import CompleteTheLook from '../../components/CompleteTheLook';

export default function ProductPage() {
  const router = useRouter();
  const { id } = router.query;

  return (
    <div>
      <Header />
      <main className="max-w-6xl mx-auto p-6">
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 bg-white shadow rounded p-6">
            <div className="h-96 bg-gray-100 rounded">Product gallery placeholder</div>
            <div className="mt-6">
              <h1 className="text-3xl font-semibold">Product Title</h1>
              <p className="mt-2 text-gray-600">Luxury fashion description for the selected item.</p>
            </div>
            <CompleteTheLook />
          </div>
          <aside className="space-y-4">
            {id && <ShopTheLook productId={id as string} />}
            <div className="bg-white shadow rounded p-4">
              <button className="w-full py-3 bg-primary text-white rounded">Add to cart</button>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
