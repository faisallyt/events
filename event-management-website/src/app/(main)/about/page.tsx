import { Award, Users, Heart, Target } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "About Us - Premier Event Management Company | EventVista",
  description:
    "Learn about EventVista, Delhi NCR's leading event management company. Our story, mission, and commitment to creating unforgettable celebrations.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white pt-32 pb-20">
      <div className="container-custom">
        {/* Header */}
        <div className="max-w-3xl mb-32">
          <h1 className="section-title elegant-line mb-6">About EventVista</h1>
          <p className="text-2xl text-gray-600 font-light leading-relaxed mb-8">
            We are Delhi NCR&apos;s premier event management company, dedicated
            to transforming your vision into unforgettable experiences.
          </p>
          <p className="text-lg text-gray-600 font-light leading-relaxed">
            Since 2015, we&apos;ve been crafting exceptional celebrations - from
            intimate family gatherings to grand corporate galas. Our passion
            lies in the details, our strength in execution, and our success in
            the smiles of our clients.
          </p>
        </div>

        {/* Our Values */}
        <div className="mb-32">
          <h2 className="text-4xl font-bold mb-16 uppercase tracking-tight font-display text-center">
            Our Core Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border-2 border-black">
            {[
              {
                icon: Target,
                title: "Excellence",
                description:
                  "We pursue perfection in every detail, ensuring each event exceeds expectations and creates lasting memories.",
              },
              {
                icon: Heart,
                title: "Passion",
                description:
                  "We genuinely care about your celebration. Your joy and satisfaction drive everything we do.",
              },
              {
                icon: Users,
                title: "Collaboration",
                description:
                  "We work closely with you, listening to your vision and bringing our expertise to make it reality.",
              },
              {
                icon: Award,
                title: "Innovation",
                description:
                  "We stay ahead of trends, constantly evolving to bring fresh, creative ideas to your events.",
              },
            ].map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="p-12 lg:p-16 border-black hover:bg-black hover:text-white transition-all duration-500 group"
                  style={{
                    borderRight:
                      (index + 1) % 2 !== 0 ? "2px solid black" : "none",
                    borderBottom: index < 2 ? "2px solid black" : "none",
                  }}>
                  <Icon className="w-16 h-16 mb-6" />
                  <h3 className="text-2xl font-bold mb-4 uppercase tracking-wide">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 group-hover:text-gray-300 font-light leading-relaxed text-lg">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Our Journey */}
        <div className="mb-32">
          <h2 className="text-4xl font-bold mb-16 uppercase tracking-tight font-display">
            Our Journey
          </h2>
          <div className="space-y-0 border-2 border-black">
            {[
              {
                year: "2015",
                title: "Founded",
                description:
                  "Started with a vision to revolutionize event management in Delhi NCR",
              },
              {
                year: "2017",
                title: "Expansion",
                description:
                  "Grew our team and expanded services to cover all event types",
              },
              {
                year: "2019",
                title: "Recognition",
                description:
                  'Awarded "Best Event Management Company" by Delhi Chamber of Commerce',
              },
              {
                year: "2021",
                title: "Digital Innovation",
                description:
                  "Launched 20-minute quotation service and virtual planning tools",
              },
              {
                year: "2023",
                title: "500+ Events",
                description:
                  "Celebrated our 500th successful event with 100% client satisfaction",
              },
              {
                year: "2024",
                title: "Industry Leader",
                description:
                  "Recognized as Delhi NCR's most trusted event management platform",
              },
            ].map((milestone, index) => (
              <div
                key={index}
                className="flex flex-col md:flex-row border-black hover:bg-black hover:text-white transition-all duration-500 group"
                style={{
                  borderBottom: index !== 5 ? "2px solid black" : "none",
                }}>
                <div className="md:w-1/4 p-8 md:border-r-2 border-black">
                  <div className="text-5xl font-bold font-display">
                    {milestone.year}
                  </div>
                </div>
                <div className="md:w-3/4 p-8">
                  <h3 className="text-2xl font-bold mb-3 uppercase tracking-wide">
                    {milestone.title}
                  </h3>
                  <p className="text-gray-600 group-hover:text-gray-300 font-light text-lg leading-relaxed">
                    {milestone.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-32">
          <h2 className="text-4xl font-bold mb-16 uppercase tracking-tight font-display text-center">
            Meet Our Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-2 border-black">
            {[
              {
                name: "Rajesh Kumar",
                role: "Founder & CEO",
                expertise: "Event Strategy",
              },
              {
                name: "Priya Sharma",
                role: "Creative Director",
                expertise: "Design & Decor",
              },
              {
                name: "Amit Verma",
                role: "Operations Head",
                expertise: "Logistics",
              },
            ].map((member, index) => (
              <div
                key={index}
                className="p-12 text-center border-black hover:bg-black hover:text-white transition-all duration-500 group"
                style={{
                  borderRight: index !== 2 ? "2px solid black" : "none",
                }}>
                <div className="w-32 h-32 mx-auto mb-6 border-2 border-black group-hover:border-white rounded-full bg-gray-100 flex items-center justify-center">
                  <Users className="w-16 h-16 text-gray-400" />
                </div>
                <h3 className="text-xl font-bold mb-2 uppercase tracking-wide">
                  {member.name}
                </h3>
                <p className="text-gray-600 group-hover:text-gray-300 mb-2">
                  {member.role}
                </p>
                <p className="text-sm text-gray-500 group-hover:text-gray-400 uppercase tracking-wider">
                  {member.expertise}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-0 border-2 border-black mb-20">
          {[
            { value: "500+", label: "Events Delivered" },
            { value: "10,000+", label: "Happy Guests" },
            { value: "50+", label: "Partner Venues" },
            { value: "100%", label: "Satisfaction Rate" },
          ].map((stat, index) => (
            <div
              key={index}
              className="text-center p-12 border-black hover:bg-black hover:text-white transition-all duration-500"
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

        {/* CTA */}
        <div className="bg-black text-white p-16 text-center">
          <h2 className="text-4xl font-bold mb-6 font-display uppercase tracking-tight">
            Let&apos;s Create Something Extraordinary
          </h2>
          <p className="text-xl text-gray-300 mb-10 font-light max-w-2xl mx-auto">
            Join our family of satisfied clients and experience the EventVista
            difference
          </p>
          <Link
            href="/quotation"
            className="btn-secondary bg-white text-black hover:bg-gray-200 hover:text-black border-white">
            Start Your Journey
          </Link>
        </div>
      </div>
    </div>
  );
}
