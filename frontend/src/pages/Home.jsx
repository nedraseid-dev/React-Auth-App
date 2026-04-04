import Navbar from '../components/Navbar';
import Destinations from '../components/Destinations';

export default function Home() {
  return (
    <div className="bg-black min-h-screen">
      <Navbar />
      <div className="relative h-[80vh] bg-cover bg-center flex items-center justify-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1950&q=80')" }}>
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-bold text-white drop-shadow-lg mb-4">Land of Origins</h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-8">Discover Ethiopia – where humanity, history, and nature come alive.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 rounded-full font-semibold transition shadow-lg">Explore Now</button>
            <button className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white px-8 py-3 rounded-full font-semibold transition">Watch Video</button>
          </div>
        </div>
      </div>
      <Destinations />
      <div className="bg-gray-900 py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">🇪🇹 A Culture Like No Other</h2>
          <p className="text-gray-400 max-w-3xl mx-auto mb-12">From the colorful Timkat festival to the delicious injera and coffee ceremonies, Ethiopian culture is vibrant and welcoming.</p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl shadow-md hover:shadow-lg transition border border-gray-700"><div className="text-5xl mb-3">☕</div><h3 className="font-bold text-xl mb-2 text-white">Coffee Ceremony</h3><p className="text-gray-300">Experience the ancient ritual of Ethiopian coffee – a symbol of friendship and hospitality.</p></div>
            <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl shadow-md hover:shadow-lg transition border border-gray-700"><div className="text-5xl mb-3">🕊️</div><h3 className="font-bold text-xl mb-2 text-white">Timkat Festival</h3><p className="text-gray-300">The Ethiopian Orthodox celebration of Epiphany, a colorful and spiritual event.</p></div>
            <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl shadow-md hover:shadow-lg transition border border-gray-700"><div className="text-5xl mb-3">🍽️</div><h3 className="font-bold text-xl mb-2 text-white">Unique Cuisine</h3><p className="text-gray-300">Injera, doro wat, kitfo – a burst of flavors you won't forget.</p></div>
          </div>
        </div>
      </div>
      <footer className="bg-black text-gray-400 py-8 text-center border-t border-gray-800">
        <p>© 2026 Visit Ethiopia | Explore the Beauty of the Land of Origins 🇪🇹</p>
        <p className="text-sm text-amber-600/80 mt-2">Inspired by the magic of Ethiopia</p>
      </footer>
    </div>
  );
}