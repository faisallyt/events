"use client";

import { useState } from "react";
import { X } from "lucide-react";

// export const metadata = {
//   title: "Event Gallery - Our Work | EventVista",
//   description:
//     "Browse through our portfolio of beautifully executed events across Delhi NCR. Weddings, corporate events, and celebrations.",
// };

const galleryItems = [
  {
    id: 1,
    title: "Royal Wedding Reception",
    category: "Weddings",
    image: "/images/gallery/wedding-1.jpg",
    description: "500 guests • Imperial Ballroom • Traditional meets Modern",
  },
  {
    id: 2,
    title: "Corporate Annual Gala",
    category: "Corporate",
    image: "/images/gallery/corporate-1.jpg",
    description: "800 guests • Convention Center • Minimalist Elegance",
  },
  {
    id: 3,
    title: "Intimate Haldi Ceremony",
    category: "Weddings",
    image: "/images/gallery/haldi-1.jpg",
    description: "100 guests • Garden Venue • Vibrant Yellow Theme",
  },
  {
    id: 4,
    title: "Product Launch Event",
    category: "Corporate",
    image: "/images/gallery/launch-1.jpg",
    description: "300 guests • Modern Studio • Tech-Forward Design",
  },
  {
    id: 5,
    title: "Grand Sangeet Night",
    category: "Weddings",
    image: "/images/gallery/sangeet-1.jpg",
    description: "400 guests • Outdoor Venue • Fairy Light Paradise",
  },
  {
    id: 6,
    title: "Baby Shower Celebration",
    category: "Personal",
    image: "/images/gallery/baby-shower-1.jpg",
    description: "50 guests • Private Villa • Pastel Dreams",
  },
  {
    id: 7,
    title: "Diwali Corporate Party",
    category: "Cultural",
    image: "/images/gallery/diwali-1.jpg",
    description: "200 guests • Hotel Banquet • Traditional Decor",
  },
  {
    id: 8,
    title: "Luxury Engagement",
    category: "Weddings",
    image: "/images/gallery/engagement-1.jpg",
    description: "150 guests • Rooftop Venue • Champagne & Roses",
  },
];

const categories = ["All", "Weddings", "Corporate", "Cultural", "Personal"];

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState<
    (typeof galleryItems)[0] | null
  >(null);

  const filteredItems =
    selectedCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === selectedCategory);

  return (
    <div className="min-h-screen bg-white pt-32 pb-20">
      <div className="container-custom">
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <h1 className="section-title elegant-line mb-6">Our Portfolio</h1>
          <p className="text-xl text-gray-600 font-light leading-relaxed">
            Explore our collection of meticulously crafted events. Each
            celebration tells a unique story of elegance, precision, and
            unforgettable moments.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-0 mb-16 border-2 border-black">
          {categories.map((category, index) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-8 py-4 font-semibold uppercase text-sm tracking-wider transition-all duration-300 ${
                selectedCategory === category
                  ? "bg-black text-white"
                  : "bg-white text-black hover:bg-gray-100"
              } ${
                index !== categories.length - 1 ? "border-r-2 border-black" : ""
              }`}>
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-2 border-black">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              className="relative aspect-square border-black overflow-hidden group cursor-pointer"
              style={{
                borderRight: (index + 1) % 3 !== 0 ? "2px solid black" : "none",
                borderBottom:
                  index < filteredItems.length - 3 ? "2px solid black" : "none",
              }}
              onClick={() => setSelectedImage(item)}>
              {/* Placeholder Image */}
              <div className="absolute inset-0 bg-gray-100 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">🎉</div>
                  <p className="text-gray-400 text-sm uppercase tracking-wider">
                    {item.category}
                  </p>
                </div>
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-90 transition-all duration-500 flex items-center justify-center p-8">
                <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500 text-center">
                  <h3 className="text-2xl font-bold mb-3 uppercase tracking-tight font-display">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-300 font-light">
                    {item.description}
                  </p>
                  <span className="inline-block mt-6 text-xs uppercase tracking-widest border border-white px-4 py-2">
                    View Details
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {selectedImage && (
          <div
            className="fixed inset-0 bg-black bg-opacity-95 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}>
            <button
              className="absolute top-8 right-8 text-white hover:text-gray-300 transition-colors"
              onClick={() => setSelectedImage(null)}>
              <X className="w-8 h-8" />
            </button>
            <div className="max-w-4xl w-full text-white">
              <div className="aspect-video bg-gray-800 mb-8 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-8xl mb-4">🎉</div>
                  <p className="text-gray-400 text-sm uppercase tracking-wider">
                    {selectedImage.category}
                  </p>
                </div>
              </div>
              <h2 className="text-4xl font-bold mb-4 uppercase tracking-tight font-display">
                {selectedImage.title}
              </h2>
              <p className="text-xl text-gray-300 font-light">
                {selectedImage.description}
              </p>
            </div>
          </div>
        )}

        {/* CTA */}
        <div className="mt-20 bg-black text-white p-16 text-center">
          <h2 className="text-4xl font-bold mb-6 font-display uppercase tracking-tight">
            Want Your Event Featured Here?
          </h2>
          <p className="text-xl text-gray-300 mb-10 font-light max-w-2xl mx-auto">
            Let&apos;s create something extraordinary together
          </p>
          <a
            href="/quotation"
            className="btn-secondary bg-white text-black hover:bg-gray-200 hover:text-black border-white">
            Start Planning
          </a>
        </div>
      </div>
    </div>
  );
}
