import { useEffect, useState } from 'react';
import axios from 'axios';
import Header from '../components/Header';

export default function SavedOutfits() {
  const [boards, setBoards] = useState<any[]>([]);

  useEffect(() => {
    axios.get(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'}/api/outfit-boards`, { withCredentials: true })
      .then(r => setBoards(r.data.boards))
      .catch(() => setBoards([]));
  }, []);

  return (
    <div>
      <Header />
      <main className="max-w-6xl mx-auto p-6">
        <h1 className="text-3xl font-semibold">Saved Outfit Closet</h1>
        <p className="mt-2 text-gray-600">Organize outfits by occasion, save favorites, and share looks with friends.</p>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {boards.map(board => (
            <div key={board.id} className="bg-white shadow rounded p-4">
              <h2 className="font-semibold">{board.name}</h2>
              <p className="text-sm text-gray-500">{board.occasion || 'General'} · {board.items.length} items</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
