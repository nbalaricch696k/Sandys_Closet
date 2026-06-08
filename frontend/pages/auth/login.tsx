import { useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/router';

export default function Login(){
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  async function submit(e: any){
    e.preventDefault();
    try{
      await axios.post(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'}/api/auth/login`, { email, password }, { withCredentials: true });
      router.push('/profile');
    }catch(err){
      alert('Login failed');
    }
  }

  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-semibold">Sign in</h1>
      <form onSubmit={submit} className="mt-4 flex flex-col gap-3">
        <input className="border p-2" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input type="password" className="border p-2" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="bg-primary text-white px-4 py-2 rounded">Login</button>
      </form>
    </div>
  )
}
