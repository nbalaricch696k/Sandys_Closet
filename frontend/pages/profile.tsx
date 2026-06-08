import { useEffect, useState } from 'react';
import axios from 'axios';
import Link from 'next/link';

export default function Profile(){
  const [user, setUser] = useState<any>(null);

  useEffect(()=>{
    axios.get(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'}/api/auth/me`, { withCredentials: true })
      .then(r=>setUser(r.data.user))
      .catch(()=>setUser(null));
  },[])

  if (!user) return <div className="p-6">Not signed in. <a href="/auth/login" className="text-primary">Sign in</a></div>

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-semibold">Welcome, {user.name || user.email}</h1>
      <p className="mt-2">Member since: {new Date(user.createdAt).toLocaleDateString()}</p>
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link href="/wallet" className="rounded-lg border p-4 hover:shadow">Wallet</Link>
        <Link href="/saved-outfits" className="rounded-lg border p-4 hover:shadow">Saved Outfits</Link>
        <Link href="/reorder" className="rounded-lg border p-4 hover:shadow">Reorder</Link>
      </div>
    </div>
  )
}
