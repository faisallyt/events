import {
  CheckCircle,
  Clock,
  Shield,
  Sparkles,
  Users,
  Heart,
} from "lucide-react";

export default function WhyChooseUs() {
  const features = [
    {
      icon: Sparkles,
      title: "100% Customization",
      description:
        "Every element tailored to your vision - themes, food, decor, entertainment",
    },
    {
      icon: Clock,
      title: "20-Minute Quotation",
      description:
        "Get detailed pricing and plan within 20 minutes via text or voice message",
    },
    {
      icon: Shield,
      title: "Verified Vendors",
      description:
        "All vendors and venues are personally verified for quality and reliability",
    },
    {
      icon: Users,
      title: "Dedicated Coordinator",
      description:
        "Personal event manager assigned to handle every detail from start to finish",
    },
    {
      icon: CheckCircle,
      title: "Transparent Pricing",
      description:
        "No hidden costs. Clear breakdown of all expenses with flexible payment options",
    },
    {
      icon: Heart,
      title: "Stress-Free Experience",
      description:
        "We handle logistics, vendors, and coordination so you can enjoy your event",
    },
  ];

  return (
    <section className="py-32 bg-gray-50">
      <div className="container-custom">
        {/* Section Header */}
        <div className="max-w-3xl mb-20">
          <h2 className="section-title elegant-line mb-6">Why Choose Us</h2>
          <p className="text-xl text-gray-600 font-light leading-relaxed">
            We&apos;re not just event planners - we&apos;re your celebration
            partners committed to making your vision a reality
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-2 border-black">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="p-12 border-black hover:bg-black hover:text-white transition-all duration-500 group"
                style={{
                  borderRight:
                    (index + 1) % 3 !== 0 ? "2px solid black" : "none",
                  borderBottom: index < 3 ? "2px solid black" : "none",
                }}>
                <div className="w-16 h-16 border-2 border-black group-hover:border-white flex items-center justify-center mb-6 transition-colors">
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-4 uppercase tracking-wide">
                  {feature.title}
                </h3>
                <p className="text-gray-600 group-hover:text-gray-300 font-light leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="mt-20 bg-black text-white p-16 text-center">
          <h3 className="text-4xl font-bold mb-6 font-display uppercase tracking-tight">
            Ready to Plan Your Dream Event?
          </h3>
          <p className="text-xl mb-10 text-gray-300 font-light max-w-2xl mx-auto">
            Get started with a free consultation and personalized quote
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a
              href="/quotation"
              className="bg-white text-black hover:bg-gray-200 font-semibold py-4 px-8 rounded-none transition-all duration-300 uppercase tracking-wider text-sm border-2 border-white">
              Get Free Quote Now
            </a>
            <a
              href="/contact"
              className="bg-transparent border-2 border-white hover:bg-white hover:text-black font-semibold py-4 px-8 rounded-none transition-all duration-300 uppercase tracking-wider text-sm">
              Schedule a Call
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
