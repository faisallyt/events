"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EVENT_CATEGORIES } from "@/lib/constants/events";

export default function EventCategories() {
  return (
    <section className="py-32 bg-gray-50">
      <div className="container-custom">
        {/* Section Header */}
        <div className="max-w-3xl mb-20">
          <h2 className="section-title elegant-line mb-6">Our Expertise</h2>
          <p className="text-xl text-gray-600 font-light leading-relaxed">
            From intimate family gatherings to grand corporate galas, we
            orchestrate every detail with precision and sophistication
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border-2 border-black">
          {EVENT_CATEGORIES.map((category, index) => (
            <Link
              key={category.id}
              href={`/events/${category.slug}`}
              className="group relative bg-white border-black hover:bg-black transition-all duration-500 overflow-hidden"
              style={{
                borderRight: index % 2 === 0 ? "2px solid black" : "none",
                borderBottom: index < 2 ? "2px solid black" : "none",
              }}>
              <div className="p-12 lg:p-16 min-h-[400px] flex flex-col justify-between">
                {/* Number */}
                <div className="text-8xl font-bold text-gray-100 group-hover:text-gray-900 transition-colors duration-500 font-display">
                  {String(index + 1).padStart(2, "0")}
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <div className="text-5xl group-hover:scale-110 transition-transform duration-500">
                    {category.icon}
                  </div>
                  <h3 className="text-3xl font-bold text-black group-hover:text-white transition-colors duration-500 font-display tracking-tight">
                    {category.name}
                  </h3>
                  <p className="text-gray-600 group-hover:text-gray-300 transition-colors duration-500 font-light">
                    {category.description}
                  </p>

                  <div className="flex items-center text-black group-hover:text-white font-medium uppercase text-sm tracking-wider pt-4">
                    <span>Explore</span>
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
              </div>

              {/* Hover Effect Overlay */}
              <div className="absolute inset-0 bg-black transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 -z-10"></div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
