export default function Destinations() {
  const places = [
    { name: "Lalibela", desc: "Famous rock-hewn churches carved from stone.", img: "https://upload.wikimedia.org/wikipedia/commons/8/8c/Lalibela%2C_St._George%27s_Church.jpg" },
    { name: "Simien Mountains", desc: "Breathtaking landscapes and wildlife.", img: "https://upload.wikimedia.org/wikipedia/commons/5/5c/Simien_Mountains_Ethiopia.jpg" },
    { name: "Danakil Depression", desc: "One of the hottest and most unique places on earth.", img: "https://upload.wikimedia.org/wikipedia/commons/0/0c/Danakil_Depression.jpg" },
    { name: "Axum", desc: "Ancient city with historical obelisks.", img: "https://upload.wikimedia.org/wikipedia/commons/3/3d/Axum_Obelisk.jpg" }
  ];

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6 text-center">Top Destinations</h2>
      <div className="grid md:grid-cols-4 gap-6">
        {places.map((place, idx) => (
          <div key={idx} className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden">
            <img src={place.img} alt={place.name} className="h-40 w-full object-cover" />
            <div className="p-4">
              <h3 className="font-bold text-lg">{place.name}</h3>
              <p className="text-sm text-gray-600">{place.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}