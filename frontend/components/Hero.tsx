export default function Hero(){
  return (
    <section className="bg-gradient-to-r from-pink-100 to-white py-20">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1">
          <h1 className="text-4xl md:text-6xl font-extrabold text-primary">Luxury fashion, curated for you</h1>
          <p className="mt-4 text-gray-600">Discover the newest arrivals from top designers.</p>
          <div className="mt-6 flex gap-4">
            <button className="bg-primary text-white px-6 py-3 rounded">Shop Now</button>
            <button className="border border-primary text-primary px-6 py-3 rounded">New Arrivals</button>
          </div>
        </div>
        <div className="flex-1">
          <div className="h-64 bg-gray-200 rounded-lg">Image Placeholder</div>
        </div>
      </div>
    </section>
  )
}
