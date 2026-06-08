import Link from 'next/link'

export default function Header(){
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-6xl mx-auto flex items-center justify-between p-4">
        <Link href="/" className="text-2xl font-bold text-primary">SANDYS CLOSET</Link>
        <nav className="space-x-4">
          <Link href="/wallet">Wallet</Link>
          <Link href="/saved-outfits">Saved Outfits</Link>
          <Link href="/reorder">Reorder</Link>
          <Link href="/admin">Admin</Link>
        </nav>
      </div>
    </header>
  )
}
