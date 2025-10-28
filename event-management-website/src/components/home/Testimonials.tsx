"use client";

import { Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Priya & Rahul Sharma",
    event: "Wedding Reception",
    rating: 5,
    comment:
      "EventVista made our dream wedding come true! Every detail was perfect, from the stunning decor to the delicious food. The team was professional, creative, and went above and beyond.",
    date: "December 2024",
  },
  {
    id: 2,
    name: "Amit Patel",
    event: "Corporate Annual Meet",
    rating: 5,
    comment:
      "We hired EventVista for our company annual meet with 500+ guests. The execution was flawless! From venue selection to entertainment, everything was handled professionally.",
    date: "November 2024",
  },
  {
    id: 3,
    name: "Sneha Reddy",
    event: "Baby Shower",
    rating: 5,
    comment:
      "The most beautiful baby shower! The team understood exactly what I wanted and created a magical celebration. The 20-minute quotation promise is real - super quick response!",
    date: "October 2024",
  },
];

export default function Testimonials() {
  return (
    <section className="py-32 bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <div className="max-w-3xl mb-20">
          <h2 className="section-title elegant-line mb-6">Client Stories</h2>
          <p className="text-xl text-gray-600 font-light leading-relaxed">
            Real experiences from real celebrations. Join hundreds of satisfied
            clients across Delhi NCR
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-2 border-black">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="p-10 border-black hover:bg-black hover:text-white transition-all duration-500 group"
              style={{
                borderRight:
                  index !== testimonials.length - 1
                    ? "2px solid black"
                    : "none",
              }}>
              {/* Rating */}
              <div className="flex items-center space-x-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-black group-hover:fill-white text-black group-hover:text-white transition-colors"
                  />
                ))}
              </div>

              {/* Comment */}
              <p className="text-gray-700 group-hover:text-gray-300 mb-8 font-light leading-relaxed italic">
                &quot;{testimonial.comment}&quot;
              </p>

              {/* Author */}
              <div className="pt-6 border-t-2 border-gray-200 group-hover:border-gray-700 transition-colors">
                <h4 className="font-semibold uppercase tracking-wide text-sm mb-1">
                  {testimonial.name}
                </h4>
                <p className="text-sm text-gray-600 group-hover:text-gray-400">
                  {testimonial.event}
                </p>
                <p className="text-xs text-gray-500 group-hover:text-gray-500 mt-2">
                  {testimonial.date}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-0 border-2 border-black">
          {[
            { value: "4.9/5", label: "Average Rating" },
            { value: "500+", label: "Happy Clients" },
            { value: "100%", label: "Satisfaction" },
            { value: "50+", label: "Premium Venues" },
          ].map((stat, index) => (
            <div
              key={index}
              className="text-center p-10 border-black hover:bg-black hover:text-white transition-all duration-500"
              style={{
                borderRight: (index + 1) % 4 !== 0 ? "2px solid black" : "none",
              }}>
              <div className="text-5xl font-bold mb-3 font-display">
                {stat.value}
              </div>
              <div className="text-sm uppercase tracking-wider text-gray-600 hover:text-gray-300">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
