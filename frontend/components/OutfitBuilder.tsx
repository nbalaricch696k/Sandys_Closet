import React from 'react';

export default function OutfitBuilder(){
  return (
    <div className="p-4">
      <h3 className="text-xl font-semibold">Outfit Builder</h3>
      <p className="mt-2 text-sm text-gray-600">Drag & drop items to construct an outfit (UI scaffold).</p>
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="border p-3">Product library (placeholder)</div>
        <div className="border p-3">Outfit canvas (placeholder)</div>
      </div>
    </div>
  )
}
