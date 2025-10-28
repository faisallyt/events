"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-white overflow-hidden">
      {/* Minimal Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:64px_64px]"></div>

      {/* Large Background Text */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.02] pointer-events-none">
        <h1 className="text-[20vw] font-bold font-display">EVENTS</h1>
      </div>

      {/* Content */}
      <div className="relative z-10 container-custom text-center px-4">
        <div className="max-w-5xl mx-auto animate-fade-in">
          {/* Minimal Badge */}
          <div className="inline-flex items-center space-x-3 border-2 border-black px-6 py-3 mb-12">
            <div className="w-2 h-2 bg-black"></div>
            <span className="text-black font-medium tracking-widest uppercase text-xs">
              Delhi NCR&apos;s Premier Event Management
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-black mb-8 leading-none tracking-tighter font-display">
            YOUR VISION,
            <span className="block mt-2">OUR CELEBRATION</span>
          </h1>

          {/* Divider Line */}
          <div className="w-24 h-1 bg-black mx-auto mb-8"></div>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-gray-600 mb-6 font-light tracking-wide">
            Customized • Effortless • Elegant
          </p>

          <p className="text-lg text-gray-500 mb-12 max-w-2xl mx-auto font-light">
            From intimate gatherings to grand celebrations. Personalized
            quotation in{" "}
            <span className="font-bold text-black">20 minutes</span>.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16">
            <Link
              href="/quotation"
              className="btn-primary flex items-center space-x-3 group">
              <span>Request Quote</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </Link>
            <Link href="/gallery" className="btn-secondary">
              View Portfolio
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto pt-12 border-t-2 border-black">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-black mb-2 font-display">
                500+
              </div>
              <div className="text-sm text-gray-600 uppercase tracking-wider">
                Events
              </div>
            </div>
            <div className="text-center border-x-2 border-gray-200">
              <div className="text-4xl md:text-5xl font-bold text-black mb-2 font-display">
                100%
              </div>
              <div className="text-sm text-gray-600 uppercase tracking-wider">
                Satisfaction
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-black mb-2 font-display">
                20min
              </div>
              <div className="text-sm text-gray-600 uppercase tracking-wider">
                Response
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2">
        <div className="flex flex-col items-center space-y-2 animate-bounce">
          <span className="text-xs uppercase tracking-widest text-gray-400">
            Scroll
          </span>
          <div className="w-px h-12 bg-gray-300"></div>
        </div>
      </div>
    </section>
  );
}
