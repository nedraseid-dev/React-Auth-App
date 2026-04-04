const places = [
  { name: 'Lalibela', desc: 'Rock-hewn churches, a UNESCO wonder carved from stone.', img: 'https://upload.wikimedia.org/wikipedia/commons/8/8c/Lalibela%2C_St._George%27s_Church.jpg' },
  { name: 'Simien Mountains', desc: 'Breathtaking landscapes, endemic wildlife, and trekking paradise.', img: 'https://upload.wikimedia.org/wikipedia/commons/5/5c/Simien_Mountains_Ethiopia.jpg' },
  { name: 'Danakil Depression', desc: 'One of the hottest and most surreal places on Earth.', img: 'https://upload.wikimedia.org/wikipedia/commons/0/0c/Danakil_Depression.jpg' },
  { name: 'Axum', desc: 'Ancient city of obelisks and the legendary Ark of the Covenant.', img: 'https://upload.wikimedia.org/wikipedia/commons/3/3d/Axum_Obelisk.jpg' },
  { name: 'Gondar', desc: 'The Camelot of Africa – royal castles and churches.', img: 'https://upload.wikimedia.org/wikipedia/commons/4/4e/Gonder_Castle.jpg' },
  { name: 'Harar', desc: 'The walled city, known for hyena men and vibrant markets.', img: 'https://upload.wikimedia.org/wikipedia/commons/6/6c/Harar_-_Ethiopia_%2815031600621%29.jpg' }
];

export default function Destinations() {
  return (
    <div className="py-16 px-4 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold text-center text-white mb-4">✨ Must-Visit Destinations ✨</h2>
      <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">From ancient rock churches to otherworldly landscapes – Ethiopia is a land of endless discovery.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {places.map((place, idx) => (
          <div key={idx} className="group bg-gray-900/80 backdrop-blur-sm rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-800">
            <div className="h-56 overflow-hidden"><img src={place.img} alt={place.name} className="w-full h-full object-cover transition duration-500 group-hover:scale-110" /></div>
            <div className="p-5"><h3 className="font-bold text-xl mb-2 text-amber-400">{place.name}</h3><p className="text-gray-300 text-sm">{place.desc}</p><button className="mt-4 bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg text-sm transition w-full">Discover More</button></div>
          </div>
        ))}
      </div>
    </div>
  );
}