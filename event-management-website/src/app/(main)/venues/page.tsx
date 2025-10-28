import { MapPin, Users, Star, Phone } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Premium Venues in Delhi NCR | EventVista",
  description:
    "Explore our curated collection of premium venues across Delhi NCR. Hotels, banquet halls, outdoor spaces, and unique locations.",
};

const venues = [
  {
    id: 1,
    name: "Imperial Ballroom",
    location: "Connaught Place, New Delhi",
    capacity: "500-800",
    type: "Indoor Banquet",
    rating: 4.9,
    priceRange: "₹₹₹₹",
    amenities: [
      "Climate Control",
      "Parking",
      "Catering Kitchen",
      "AV Equipment",
    ],
  },
  {
    id: 2,
    name: "Garden Paradise",
    location: "Chattarpur, South Delhi",
    capacity: "300-600",
    type: "Outdoor Garden",
    rating: 4.8,
    priceRange: "₹₹₹",
    amenities: ["Natural Setting", "Lawns", "Open Bar Area", "Gazebo"],
  },
  {
    id: 3,
    name: "Sky Terrace",
    location: "Golf Course Road, Gurgaon",
    capacity: "200-400",
    type: "Rooftop Venue",
    rating: 4.9,
    priceRange: "₹₹₹₹₹",
    amenities: ["City Views", "Modern Interiors", "Premium Bar", "Pool Access"],
  },
  {
    id: 4,
    name: "Heritage Palace",
    location: "Civil Lines, Delhi",
    capacity: "400-700",
    type: "Heritage Venue",
    rating: 4.7,
    priceRange: "₹₹₹₹",
    amenities: [
      "Historical Architecture",
      "Courtyards",
      "Royal Decor",
      "Large Grounds",
    ],
  },
  {
    id: 5,
    name: "Modern Convention Center",
    location: "Noida Expressway",
    capacity: "1000-2000",
    type: "Convention Center",
    rating: 4.8,
    priceRange: "₹₹₹₹",
    amenities: [
      "Large Capacity",
      "Tech-Enabled",
      "Multiple Halls",
      "Ample Parking",
    ],
  },
  {
    id: 6,
    name: "Riverside Resort",
    location: "Faridabad",
    capacity: "250-500",
    type: "Resort Venue",
    rating: 4.6,
    priceRange: "₹₹₹",
    amenities: [
      "Riverside Views",
      "Accommodation",
      "Multiple Venues",
      "Adventure Activities",
    ],
  },
];

export default function VenuesPage() {
  return (
    <div className="min-h-screen bg-white pt-32 pb-20">
      <div className="container-custom">
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <h1 className="section-title elegant-line mb-6">Premium Venues</h1>
          <p className="text-xl text-gray-600 font-light leading-relaxed">
            Discover our handpicked collection of exceptional venues across
            Delhi NCR. From grand ballrooms to intimate gardens, find the
            perfect setting for your celebration.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-0 border-2 border-black mb-20">
          {[
            { value: "50+", label: "Premium Venues" },
            { value: "100%", label: "Verified" },
            { value: "All", label: "Locations Covered" },
            { value: "24/7", label: "Support" },
          ].map((stat, index) => (
            <div
              key={index}
              className="text-center p-10 border-black hover:bg-black hover:text-white transition-all duration-500"
              style={{
                borderRight: (index + 1) % 4 !== 0 ? "2px solid black" : "none",
              }}>
              <div className="text-4xl font-bold mb-2 font-display">
                {stat.value}
              </div>
              <div className="text-sm uppercase tracking-wider text-gray-600 hover:text-gray-300">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Venues Grid */}
        <div className="space-y-0 border-2 border-black mb-20">
          {venues.map((venue, index) => (
            <div
              key={venue.id}
              className="border-black hover:bg-black hover:text-white transition-all duration-500 group"
              style={{
                borderBottom:
                  index !== venues.length - 1 ? "2px solid black" : "none",
              }}>
              <div className="p-10 md:p-12">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
                  {/* Left Content */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h2 className="text-3xl font-bold mb-2 uppercase tracking-tight font-display">
                          {venue.name}
                        </h2>
                        <div className="flex items-center space-x-2 text-gray-600 group-hover:text-gray-300 mb-3">
                          <MapPin className="w-4 h-4" />
                          <span className="font-light">{venue.location}</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="w-5 h-5 fill-black group-hover:fill-white" />
                        <span className="font-bold">{venue.rating}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div>
                        <div className="text-xs uppercase tracking-wider text-gray-500 group-hover:text-gray-400 mb-1">
                          Capacity
                        </div>
                        <div className="flex items-center space-x-2">
                          <Users className="w-4 h-4" />
                          <span className="font-semibold">
                            {venue.capacity}
                          </span>
                        </div>
                      </div>
                      <div>
                        <div className="text-xs uppercase tracking-wider text-gray-500 group-hover:text-gray-400 mb-1">
                          Type
                        </div>
                        <div className="font-semibold">{venue.type}</div>
                      </div>
                    </div>

                    {/* Amenities */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {venue.amenities.map((amenity, idx) => (
                        <span
                          key={idx}
                          className="text-xs px-3 py-1 border border-black group-hover:border-white uppercase tracking-wider">
                          {amenity}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right Content */}
                  <div className="lg:text-right space-y-4">
                    <div className="text-3xl font-bold font-display">
                      {venue.priceRange}
                    </div>
                    <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
                      <Link
                        href="/quotation"
                        className="px-6 py-3 bg-black group-hover:bg-white text-white group-hover:text-black border-2 border-black group-hover:border-white text-center font-semibold uppercase text-sm tracking-wider transition-all duration-300">
                        Get Quote
                      </Link>
                      <a
                        href="tel:+911234567890"
                        className="px-6 py-3 border-2 border-black group-hover:border-white text-center font-semibold uppercase text-sm tracking-wider transition-all duration-300 flex items-center justify-center space-x-2">
                        <Phone className="w-4 h-4" />
                        <span>Call Now</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="bg-black text-white p-16 text-center">
          <h2 className="text-4xl font-bold mb-6 font-display uppercase tracking-tight">
            Can&apos;t Find What You&apos;re Looking For?
          </h2>
          <p className="text-xl text-gray-300 mb-10 font-light max-w-2xl mx-auto">
            We work with 50+ premium venues across Delhi NCR. Tell us your
            requirements and we&apos;ll find the perfect match.
          </p>
          <Link
            href="/quotation"
            className="btn-secondary bg-white text-black hover:bg-gray-200 hover:text-black border-white">
            Tell Us Your Requirements
          </Link>
        </div>
      </div>
    </div>
  );
}
