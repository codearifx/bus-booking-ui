import React from 'react';
import { ArrowRight, Phone } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative pt-32 pb-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Content Area */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-gray-50 border border-gray-100 rounded-full text-xs font-semibold uppercase tracking-wider text-gray-500 mb-6 animate-fade-in">
            <span className="w-1.5 h-1.5 rounded-full bg-black"></span>
            Travel Partner in Madurai
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tight leading-[1.1] mb-6">
            Safe, Comfortable & <br className="hidden sm:inline" />
            <span className="text-orange-500">Affordable</span> Bus Travel
          </h1>
          
          <p className="text-lg text-gray-600 font-normal leading-relaxed mb-8 max-w-2xl mx-auto">
            Experience premium journeys across Southern India with Madurai Balaje Tours & Travels. 
            We guarantee punctual departures, professional drivers, and top-tier luxury coaches.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#booking"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-base font-semibold rounded-xl text-white bg-black hover:bg-gray-800 transition-all duration-200 shadow-md hover:shadow-lg group"
            >
              Book Now
              <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-base font-semibold rounded-xl text-gray-950 bg-white border border-gray-200 hover:border-black transition-all duration-200 shadow-sm hover:shadow"
            >
              Contact Us
            </a>
          </div>
        </div>

        {/* Bus Image Container */}
        <div className="relative mt-8 max-w-2xl mx-auto">
          {/* Subtle decoration elements */}
          <div className="absolute -inset-1 bg-gradient-to-r from-gray-100 to-gray-200 rounded-3xl blur opacity-25 -z-10"></div>
          
          <div className="relative bg-gray-50 rounded-2xl md:rounded-3xl border border-gray-100 p-2 md:p-4 overflow-hidden shadow-xl">
            <img
              src="/luxury_bus.png"
              alt="Madurai Balaje Luxury Sleeper Coach"
              width={871}
              height={725}
              className="w-full h-auto object-contain rounded-xl md:rounded-2xl shadow-sm hover:scale-[1.01] transition-transform duration-500"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
