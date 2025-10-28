import { EVENT_CATEGORIES } from "@/lib/constants/events";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "Event Services - Weddings, Corporate & More | EventVista",
  description:
    "Explore our comprehensive event management services across Delhi NCR. Weddings, corporate events, cultural celebrations, and private parties.",
};

export default function EventsPage() {
  return (
    <div className="min-h-screen bg-white pt-32 pb-20">
      <div className="container-custom">
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <h1 className="section-title elegant-line mb-6">Our Services</h1>
          <p className="text-xl text-gray-600 font-light leading-relaxed">
            From intimate family gatherings to grand corporate galas, we
            specialize in creating unforgettable experiences tailored to your
            vision
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border-2 border-black">
          {EVENT_CATEGORIES.map((category, index) => (
            <div
              key={category.id}
              className="group relative bg-white border-black hover:bg-black transition-all duration-500"
              style={{
                borderRight: index % 2 === 0 ? "2px solid black" : "none",
                borderBottom:
                  index < EVENT_CATEGORIES.length - 2
                    ? "2px solid black"
                    : "none",
              }}>
              <Link href={`/events/${category.slug}`} className="block p-16">
                {/* Icon */}
                <div className="text-7xl mb-8 group-hover:scale-110 transition-transform duration-500">
                  {category.icon}
                </div>

                {/* Content */}
                <h2 className="text-4xl font-bold text-black group-hover:text-white mb-4 font-display uppercase tracking-tight transition-colors">
                  {category.name}
                </h2>
                <p className="text-gray-600 group-hover:text-gray-300 mb-8 font-light text-lg leading-relaxed transition-colors">
                  {category.description}
                </p>

                {/* Subcategories */}
                {category.subcategories && (
                  <div className="mb-8">
                    <h3 className="text-sm uppercase tracking-wider text-gray-500 group-hover:text-gray-400 mb-4 transition-colors">
                      Services Include:
                    </h3>
                    <div className="flex flex-wrap gap-3">
                      {category.subcategories.slice(0, 6).map((sub, idx) => (
                        <span
                          key={idx}
                          className="text-xs px-3 py-1 border border-black group-hover:border-white group-hover:text-white transition-colors">
                          {sub}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* CTA */}
                <div className="flex items-center text-black group-hover:text-white font-semibold uppercase text-sm tracking-wider transition-colors">
                  <span>Explore Services</span>
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />
                </div>
              </Link>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 bg-black text-white p-16 text-center">
          <h2 className="text-4xl font-bold mb-6 font-display uppercase tracking-tight">
            Not Sure Which Service You Need?
          </h2>
          <p className="text-xl text-gray-300 mb-10 font-light max-w-2xl mx-auto">
            Let us help you plan the perfect event. Get a personalized
            consultation and quote.
          </p>
          <Link
            href="/quotation"
            className="btn-secondary bg-white text-black hover:bg-gray-200 hover:text-black border-white">
            Get Free Consultation
          </Link>
        </div>
      </div>
    </div>
  );
}
