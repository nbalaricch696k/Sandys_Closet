import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function RecentlyViewed(){
  const [products, setProducts] = useState<any[]>([]);
  useEffect(()=>{
    axios.get(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'}/api/recommendations`, { withCredentials: true })
      .then(r=>setProducts(r.data.products))
      .catch(()=>{});
  },[])

  return (
    <div className="p-4">
      <h3 className="text-lg font-semibold">Recently viewed</h3>
      <div className="mt-3 grid grid-cols-2 md:grid-cols-6 gap-3">
        {products.slice(0,6).map(p=> (
          <div key={p.id} className="border p-2 text-xs">
            <div className="h-24 bg-gray-100">Img</div>
            <div className="mt-1">{p.name}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
