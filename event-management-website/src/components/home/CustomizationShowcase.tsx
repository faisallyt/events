"use client";

import { useState } from "react";
import { Palette, Utensils, Sparkles, Camera } from "lucide-react";
import { CUSTOMIZATION_OPTIONS } from "@/lib/constants/events";
import Link from "next/link";

export default function CustomizationShowcase() {
  const [activeTab, setActiveTab] = useState<"theme" | "food" | "decor">(
    "theme"
  );

  const tabs = [
    { id: "theme" as const, label: "Themes", icon: Palette },
    { id: "food" as const, label: "Food & Menu", icon: Utensils },
    { id: "decor" as const, label: "Decor Style", icon: Sparkles },
  ];

  return (
    <section className="py-32 bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <div className="max-w-3xl mb-20">
          <h2 className="section-title elegant-line mb-6">100% Customizable</h2>
          <p className="text-xl text-gray-600 font-light leading-relaxed">
            Every detail designed around your vision. Choose themes, cuisines,
            decor, and more to create your perfect celebration
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-0 mb-16 border-2 border-black">
          {tabs.map((tab, index) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 min-w-[200px] flex items-center justify-center space-x-3 px-8 py-6 font-semibold uppercase text-sm tracking-wider transition-all duration-300 ${
                  activeTab === tab.id
                    ? "bg-black text-white"
                    : "bg-white text-black hover:bg-gray-100"
                } ${
                  index !== tabs.length - 1 ? "border-r-2 border-black" : ""
                }`}>
                <Icon className="w-5 h-5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div className="animate-fade-in">
          {activeTab === "theme" && (
            <div>
              <h3 className="text-3xl font-bold text-center mb-12 font-display uppercase tracking-tight">
                Choose Your Theme
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-0 border-2 border-black">
                {CUSTOMIZATION_OPTIONS.themes.map((theme, index) => (
                  <div
                    key={index}
                    className="p-8 text-center border-black hover:bg-black hover:text-white transition-all duration-300 cursor-pointer group"
                    style={{
                      borderRight:
                        (index + 1) % 4 !== 0 ? "2px solid black" : "none",
                      borderBottom: index < 4 ? "2px solid black" : "none",
                    }}>
                    <div className="text-5xl mb-4">🎨</div>
                    <h4 className="font-semibold uppercase text-sm tracking-wider">
                      {theme}
                    </h4>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "food" && (
            <div>
              <h3 className="text-3xl font-bold text-center mb-12 font-display uppercase tracking-tight">
                Customize Your Menu
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-2 border-black mb-12">
                {[
                  {
                    icon: "🥗",
                    title: "Multi-Cuisine",
                    desc: "Indian, Chinese, Continental, Italian, Mexican & more",
                  },
                  {
                    icon: "🍜",
                    title: "Live Counters",
                    desc: "Chaat, Pasta, Dosa, BBQ, Ice Cream & Mocktail bars",
                  },
                  {
                    icon: "🌿",
                    title: "Diet Options",
                    desc: "Veg, Non-Veg, Jain, Vegan, Gluten-Free available",
                  },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="p-10 text-center border-black hover:bg-black hover:text-white transition-all duration-500 group"
                    style={{
                      borderRight: index !== 2 ? "2px solid black" : "none",
                    }}>
                    <div className="text-5xl mb-4">{item.icon}</div>
                    <h4 className="font-bold text-lg mb-3 uppercase tracking-wide">
                      {item.title}
                    </h4>
                    <p className="text-gray-600 group-hover:text-gray-300 font-light">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
              <div className="bg-black text-white p-12 text-center">
                <p className="text-2xl font-light mb-6">
                  Mix and match from{" "}
                  <span className="font-bold">500+ dishes</span> or create your
                  signature menu
                </p>
                <Link
                  href="/customization"
                  className="btn-secondary bg-white text-black hover:bg-gray-100 hover:text-black border-white">
                  Explore Menu Options
                </Link>
              </div>
            </div>
          )}

          {activeTab === "decor" && (
            <div>
              <h3 className="text-3xl font-bold text-center mb-12 font-display uppercase tracking-tight">
                Decor Styles
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-0 border-2 border-black">
                {CUSTOMIZATION_OPTIONS.decorStyles.map((style, index) => (
                  <div
                    key={index}
                    className="p-8 text-center border-black hover:bg-black hover:text-white transition-all duration-300 cursor-pointer group"
                    style={{
                      borderRight:
                        (index + 1) % 4 !== 0 ? "2px solid black" : "none",
                      borderBottom: index < 4 ? "2px solid black" : "none",
                    }}>
                    <div className="text-5xl mb-4">✨</div>
                    <h4 className="font-semibold uppercase text-sm tracking-wider">
                      {style}
                    </h4>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Upload Inspiration Section */}
        <div className="mt-20 border-2 border-black p-12 text-center bg-gray-50">
          <Camera className="w-12 h-12 mx-auto mb-6" />
          <h3 className="text-3xl font-bold mb-4 font-display uppercase tracking-tight">
            Have Inspiration?
          </h3>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto font-light text-lg">
            Upload your Pinterest boards, photos, or reference images.
            We&apos;ll bring your vision to life exactly as you imagined.
          </p>
          <Link href="/quotation" className="btn-primary">
            Share Your Vision
          </Link>
        </div>
      </div>
    </section>
  );
}
