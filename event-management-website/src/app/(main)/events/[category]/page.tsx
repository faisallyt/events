import { EVENT_CATEGORIES } from "@/lib/constants/events";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";

interface PageProps {
  params: {
    category: string;
  };
}

export async function generateStaticParams() {
  return EVENT_CATEGORIES.map((category) => ({
    category: category.slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const category = EVENT_CATEGORIES.find((cat) => cat.slug === params.category);

  if (!category) {
    return {
      title: "Category Not Found",
    };
  }

  return {
    title: `${category.name} Services in Delhi NCR | EventVista`,
    description: `${category.description}. Professional event management services across Delhi NCR.`,
  };
}

export default function CategoryPage({ params }: PageProps) {
  const category = EVENT_CATEGORIES.find((cat) => cat.slug === params.category);

  if (!category) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white pt-32 pb-20">
      <div className="container-custom">
        {/* Back Button */}
        <Link
          href="/events"
          className="inline-flex items-center space-x-2 text-black hover:text-gray-600 mb-12 uppercase text-sm tracking-wider font-semibold">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Services</span>
        </Link>

        {/* Header */}
        <div className="mb-20">
          <div className="text-6xl mb-8">{category.icon}</div>
          <h1 className="section-title elegant-line mb-6">{category.name}</h1>
          <p className="text-2xl text-gray-600 font-light leading-relaxed max-w-3xl">
            {category.description}
          </p>
        </div>

        {/* Services Grid */}
        {category.subcategories && (
          <div className="mb-20">
            <h2 className="text-3xl font-bold mb-12 uppercase tracking-tight font-display">
              Our {category.name} Services
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-2 border-black">
              {category.subcategories.map((service, index) => (
                <div
                  key={index}
                  className="p-8 border-black hover:bg-black hover:text-white transition-all duration-500 group flex items-start space-x-4"
                  style={{
                    borderRight:
                      (index + 1) % 3 !== 0 ? "2px solid black" : "none",
                    borderBottom:
                      index < category.subcategories!.length - 3
                        ? "2px solid black"
                        : "none",
                  }}>
                  <Check className="w-6 h-6 flex-shrink-0 mt-1" />
                  <span className="font-medium text-lg">{service}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* What We Offer */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-12 uppercase tracking-tight font-display">
            What&apos;s Included
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              {
                title: "Complete Planning",
                items: [
                  "Event conceptualization",
                  "Timeline management",
                  "Budget planning",
                  "Vendor coordination",
                ],
              },
              {
                title: "Design & Decor",
                items: [
                  "Custom theme design",
                  "Floral arrangements",
                  "Lighting setup",
                  "Furniture rental",
                ],
              },
              {
                title: "Catering Services",
                items: [
                  "Multi-cuisine menus",
                  "Live counters",
                  "Beverage packages",
                  "Custom dietary options",
                ],
              },
              {
                title: "Day-of Coordination",
                items: [
                  "On-site management",
                  "Vendor supervision",
                  "Timeline execution",
                  "Problem resolution",
                ],
              },
            ].map((section, index) => (
              <div key={index} className="border-2 border-black p-8">
                <h3 className="text-xl font-bold mb-6 uppercase tracking-wide">
                  {section.title}
                </h3>
                <ul className="space-y-3">
                  {section.items.map((item, idx) => (
                    <li key={idx} className="flex items-start space-x-3">
                      <Check className="w-5 h-5 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-600 font-light">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-black text-white p-16 text-center">
          <h2 className="text-4xl font-bold mb-6 font-display uppercase tracking-tight">
            Ready to Start Planning?
          </h2>
          <p className="text-xl text-gray-300 mb-10 font-light max-w-2xl mx-auto">
            Get your personalized quote in just 20 minutes
          </p>
          <Link
            href="/quotation"
            className="btn-secondary bg-white text-black hover:bg-gray-200 hover:text-black border-white">
            Get Free Quote
          </Link>
        </div>
      </div>
    </div>
  );
}
