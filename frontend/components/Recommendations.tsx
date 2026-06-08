import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Recommendations(){
  const [products, setProducts] = useState<any[]>([]);
  useEffect(()=>{
    axios.get(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'}/api/recommendations`, { withCredentials: true })
      .then(r=>setProducts(r.data.products))
      .catch(()=>{});
  },[])

  return (
    <div className="p-4">
      <h3 className="text-lg font-semibold">Complete the look</h3>
      <div className="mt-3 grid grid-cols-2 md:grid-cols-4 gap-3">
        {products.slice(0,8).map(p=> (
          <div key={p.id} className="border p-2">
            <div className="h-40 bg-gray-100">Image</div>
            <div className="mt-2 text-sm">{p.name}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
