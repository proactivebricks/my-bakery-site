import Link from "next/link";

const specTiles = [
  { title: "Action Stopwatch", description: "Core product features and functionality" },
  { title: "Goal Conception", description: "Product vision and objectives" },
  { title: "uC Bluetooth", description: "Microcontroller and wireless connectivity specs" },
  { title: "FTS OLED Display", description: "Display technology specifications" },
  { title: "Battery", description: "Power source and battery life details" },
  { title: "Charging Ports", description: "Charging interface specifications" },
  { title: "Community", description: "User community and support" },
  { title: "Fabrication", description: "Manufacturing process and assembly" },
  { title: "Conclusion", description: "Summary and future developments" },
];

export default function Specs() {
  return (
    <div className="min-h-screen p-8 bg-gray-800">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center text-white">Product Specifications</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {specTiles.map((tile, index) => (
            <div
              key={index}
              className="bg-gray-700 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 border border-gray-600"
            >
              <h2 className="text-xl font-semibold mb-2 text-white">{tile.title}</h2>
              <p className="text-gray-300">{tile.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/"
            className="inline-block px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-300"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
} 