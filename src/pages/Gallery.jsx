import { useState } from "react";

const images = [
  {
    id: 1,
    title: "Construction Project",
    category: "Construction",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200",
  },
  {
    id: 2,
    title: "Educational Tour",
    category: "Tours",
    image:
      "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?w=1200",
  },
  {
    id: 3,
    title: "Government Meeting",
    category: "Government",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200",
  },
  {
    id: 4,
    title: "Office Setup",
    category: "Office",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200",
  },
  {
    id: 5,
    title: "Transportation",
    category: "Transport",
    image:
      "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1200",
  },
  {
    id: 6,
    title: "Engineering Services",
    category: "Engineering",
    image:
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1200",
  },
  {
    id: 7,
    title: "Industrial Visit",
    category: "Tours",
    image:
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=1200",
  },
  {
    id: 8,
    title: "Corporate Event",
    category: "Events",
    image:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?w=1200",
  },
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section className="py-24 bg-stone-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}

        <div className="text-center mb-16">
          <span className="text-orange-600 uppercase tracking-widest font-semibold">
            Gallery
          </span>

          <h1 className="text-5xl font-bold text-stone-800 mt-4">
            Our Projects & Activities
          </h1>

          <p className="mt-6 text-gray-600 max-w-3xl mx-auto leading-8">
            Explore our construction projects, educational tours,
            government works, transportation services, office setups,
            engineering projects and other successful assignments
            completed across India.
          </p>
        </div>

        {/* Gallery Grid */}

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {images.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedImage(item)}
              className="group cursor-pointer overflow-hidden rounded-3xl shadow-lg bg-white"
            >
              <div className="overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-72 w-full object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              <div className="p-5">
                <span className="text-orange-600 text-sm font-semibold uppercase">
                  {item.category}
                </span>

                <h3 className="text-xl font-bold mt-2">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox */}

        {selectedImage && (
          <div
            className="fixed inset-0 bg-black/80 flex justify-center items-center z-50 p-6"
            onClick={() => setSelectedImage(null)}
          >
            <div
              className="bg-white rounded-3xl overflow-hidden max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage.image}
                alt={selectedImage.title}
                className="w-full h-[550px] object-cover"
              />

              <div className="p-8">
                <span className="text-orange-600 font-semibold uppercase">
                  {selectedImage.category}
                </span>

                <h2 className="text-3xl font-bold mt-2">
                  {selectedImage.title}
                </h2>

                <button
                  onClick={() => setSelectedImage(null)}
                  className="mt-6 bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-xl"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}