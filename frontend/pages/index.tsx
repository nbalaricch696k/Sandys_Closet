import Head from 'next/head'
import Header from '../components/Header'
import Hero from '../components/Hero'
import Recommendations from '../components/Recommendations'
import RecentlyViewed from '../components/RecentlyViewed'
import CompleteTheLook from '../components/CompleteTheLook'

export default function Home() {
  return (
    <div>
      <Head>
        <title>SANDYS CLOSET</title>
        <meta name="description" content="Premium fashion boutique" />
      </Head>
      <Header />
      <main>
        <Hero />
        <section className="p-8 space-y-8">
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="bg-white shadow rounded p-6">
              <h2 className="text-xl font-semibold">Featured Products</h2>
              <div className="mt-4 grid gap-4">
                {Array.from({ length: 4 }).map((_, index) => (
                  <div key={index} className="border rounded p-4">Product Card</div>
                ))}
              </div>
            </div>
            <Recommendations />
            <RecentlyViewed />
          </div>
          <CompleteTheLook />
        </section>
      </main>
    </div>
  )
}
