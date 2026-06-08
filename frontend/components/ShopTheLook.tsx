import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function ShopTheLook({ productId }: { productId: string }){
  const [outfits, setOutfits] = useState<any[]>([]);

  useEffect(()=>{
    axios.get(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'}/api/outfits/for-product/${productId}`)
      .then(r=>setOutfits(r.data.outfits))
      .catch(()=>{});
  },[productId]);

  if (!outfits.length) return null;

  return (
    <div className="p-4">
      <h3 className="text-xl font-semibold">Shop the look</h3>
      <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-4">
        {outfits.map(o=> (
          <div key={o.id} className="border p-3">
            <h4 className="font-medium">{o.title}</h4>
            <p className="text-sm text-gray-500">{o.description}</p>
            <div className="mt-2 flex gap-2">
              {o.items && o.items.slice(0,4).map((it:any)=> (
                <div key={it.id} className="w-16 h-16 bg-gray-100">Img</div>
              ))}
            </div>
            <div className="mt-3 flex gap-2">
              <button className="bg-primary text-white px-3 py-1 rounded">Add outfit to cart</button>
              <button className="border px-3 py-1 rounded">Save outfit</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
