import { Palette, Utensils, Home, Music, Camera, Flower } from "lucide-react";
import Link from "next/link";
import { CUSTOMIZATION_OPTIONS } from "@/lib/constants/events";
import { CUISINES, LIVE_COUNTERS } from "@/lib/constants/menuItems";

export const metadata = {
  title: "Customization Options - Design Your Perfect Event | EventVista",
  description:
    "Explore endless customization options for your event. Themes, food menus, decor styles, entertainment, and more. 100% personalized to your vision.",
};

export default function CustomizationPage() {
  return (
    <div className="min-h-screen bg-white pt-32 pb-20">
      <div className="container-custom">
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <h1 className="section-title elegant-line mb-6">100% Customizable</h1>
          <p className="text-xl text-gray-600 font-light leading-relaxed">
            Every detail designed around you. Mix, match, and create your
            perfect celebration with our comprehensive customization options.
          </p>
        </div>

        {/* Themes Section */}
        <div className="mb-32">
          <div className="flex items-center space-x-4 mb-12">
            <Palette className="w-10 h-10" />
            <h2 className="text-4xl font-bold uppercase tracking-tight font-display">
              Event Themes
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-0 border-2 border-black">
            {CUSTOMIZATION_OPTIONS.themes.map((theme, index) => (
              <div
                key={index}
                className="p-8 text-center border-black hover:bg-black hover:text-white transition-all duration-500 group cursor-pointer"
                style={{
                  borderRight:
                    (index + 1) % 4 !== 0 ? "2px solid black" : "none",
                  borderBottom: index < 4 ? "2px solid black" : "none",
                }}>
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">
                  🎨
                </div>
                <h3 className="font-semibold uppercase text-sm tracking-wider">
                  {theme}
                </h3>
              </div>
            ))}
          </div>
        </div>

        {/* Color Palettes */}
        <div className="mb-32">
          <div className="flex items-center space-x-4 mb-12">
            <Flower className="w-10 h-10" />
            <h2 className="text-4xl font-bold uppercase tracking-tight font-display">
              Color Palettes
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-0 border-2 border-black">
            {CUSTOMIZATION_OPTIONS.colorPalettes.map((palette, index) => (
              <div
                key={index}
                className="p-8 text-center border-black hover:bg-black hover:text-white transition-all duration-500 group cursor-pointer"
                style={{
                  borderRight:
                    (index + 1) % 4 !== 0 ? "2px solid black" : "none",
                  borderBottom: index < 4 ? "2px solid black" : "none",
                }}>
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">
                  🎨
                </div>
                <h3 className="font-semibold uppercase text-sm tracking-wider">
                  {palette}
                </h3>
              </div>
            ))}
          </div>
        </div>

        {/* Cuisines */}
        <div className="mb-32">
          <div className="flex items-center space-x-4 mb-12">
            <Utensils className="w-10 h-10" />
            <h2 className="text-4xl font-bold uppercase tracking-tight font-display">
              Cuisines Available
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-0 border-2 border-black">
            {CUISINES.map((cuisine, index) => (
              <div
                key={index}
                className="p-6 text-center border-black hover:bg-black hover:text-white transition-all duration-500 group cursor-pointer"
                style={{
                  borderRight:
                    (index + 1) % 4 !== 0 ? "2px solid black" : "none",
                  borderBottom:
                    index < CUISINES.length - 4 ? "2px solid black" : "none",
                }}>
                <h3 className="font-semibold uppercase text-sm tracking-wider">
                  {cuisine}
                </h3>
              </div>
            ))}
          </div>
        </div>

        {/* Live Counters */}
        <div className="mb-32">
          <div className="flex items-center space-x-4 mb-12">
            <Home className="w-10 h-10" />
            <h2 className="text-4xl font-bold uppercase tracking-tight font-display">
              Live Food Counters
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border-2 border-black">
            {LIVE_COUNTERS.map((counter, index) => (
              <div
                key={index}
                className="p-8 flex items-center space-x-4 border-black hover:bg-black hover:text-white transition-all duration-500 group"
                style={{
                  borderRight:
                    (index + 1) % 2 !== 0 ? "2px solid black" : "none",
                  borderBottom:
                    index < LIVE_COUNTERS.length - 2
                      ? "2px solid black"
                      : "none",
                }}>
                <div className="text-3xl">🍽️</div>
                <h3 className="font-semibold text-lg uppercase tracking-wide">
                  {counter}
                </h3>
              </div>
            ))}
          </div>
        </div>

        {/* Decor Styles */}
        <div className="mb-32">
          <div className="flex items-center space-x-4 mb-12">
            <Music className="w-10 h-10" />
            <h2 className="text-4xl font-bold uppercase tracking-tight font-display">
              Decor Styles
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-0 border-2 border-black">
            {CUSTOMIZATION_OPTIONS.decorStyles.map((style, index) => (
              <div
                key={index}
                className="p-8 text-center border-black hover:bg-black hover:text-white transition-all duration-500 group cursor-pointer"
                style={{
                  borderRight:
                    (index + 1) % 4 !== 0 ? "2px solid black" : "none",
                  borderBottom: index < 4 ? "2px solid black" : "none",
                }}>
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">
                  ✨
                </div>
                <h3 className="font-semibold uppercase text-sm tracking-wider">
                  {style}
                </h3>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Services */}
        <div className="mb-20">
          <h2 className="text-4xl font-bold mb-12 uppercase tracking-tight font-display">
            Additional Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-2 border-black">
            {[
              {
                icon: Camera,
                title: "Photography & Videography",
                items: [
                  "Professional photographers",
                  "Drone coverage",
                  "Candid shoots",
                  "Photo booths",
                ],
              },
              {
                icon: Music,
                title: "Entertainment",
                items: [
                  "Live bands",
                  "DJs",
                  "Traditional artists",
                  "Emcee services",
                ],
              },
              {
                icon: Home,
                title: "Venue Services",
                items: [
                  "Venue sourcing",
                  "Setup & breakdown",
                  "Furniture rental",
                  "Climate control",
                ],
              },
            ].map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="p-10 border-black hover:bg-black hover:text-white transition-all duration-500 group"
                  style={{
                    borderRight: index !== 2 ? "2px solid black" : "none",
                  }}>
                  <Icon className="w-12 h-12 mb-6" />
                  <h3 className="text-xl font-bold mb-6 uppercase tracking-wide">
                    {service.title}
                  </h3>
                  <ul className="space-y-3">
                    {service.items.map((item, idx) => (
                      <li
                        key={idx}
                        className="text-gray-600 group-hover:text-gray-300 font-light flex items-start">
                        <span className="mr-2">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        {/* Custom Request CTA */}
        <div className="bg-black text-white p-16 text-center">
          <Camera className="w-16 h-16 mx-auto mb-6" />
          <h2 className="text-4xl font-bold mb-6 font-display uppercase tracking-tight">
            Have Something Specific in Mind?
          </h2>
          <p className="text-xl text-gray-300 mb-10 font-light max-w-2xl mx-auto">
            Upload your inspiration images, Pinterest boards, or share your
            vision. We&apos;ll bring it to life exactly as you imagined.
          </p>
          <Link
            href="/quotation"
            className="btn-secondary bg-white text-black hover:bg-gray-200 hover:text-black border-white">
            Share Your Vision
          </Link>
        </div>
      </div>
    </div>
  );
}
