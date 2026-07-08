import React from 'react';
import { ArrowRightLeft, Clock, ShieldCheck, Tag } from 'lucide-react';

export default function PopularRoutes() {
  const routes = [
    {
      from: 'Madurai',
      to: 'Chennai',
      price: '₹799',
      duration: '7h 45m',
      type: 'AC Sleeper / Seater',
      trips: '12 Daily Buses'
    },
    {
      from: 'Chennai',
      to: 'Madurai',
      price: '₹799',
      duration: '7h 50m',
      type: 'AC Sleeper / Seater',
      trips: '10 Daily Buses'
    },
    {
      from: 'Madurai',
      to: 'Bengaluru',
      price: '₹999',
      duration: '8h 30m',
      type: 'Premium Sleeper (2+1)',
      trips: '8 Daily Buses'
    },
    {
      from: 'Bengaluru',
      to: 'Madurai',
      price: '₹999',
      duration: '8h 45m',
      type: 'Premium Sleeper (2+1)',
      trips: '8 Daily Buses'
    }
  ];

  return (
    <section id="routes" className="py-24 bg-gray-50 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-gray-500">
            Most Traveled
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-orange-500 tracking-tight mt-2 mb-4">
            Popular Routes
          </h2>
          <p className="text-gray-600 text-sm sm:text-base">
            Connecting Madurai with major hubs via reliable, regular daily services. Choose your time and travel in comfort.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {routes.map((route, idx) => (
            <div 
              key={`${route.from}-${route.to}-${idx}`}
              className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Route Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2 font-bold text-gray-900 text-base">
                    <span>{route.from}</span>
                    <ArrowRightLeft className="h-4 w-4 text-gray-400 group-hover:rotate-180 transition-transform duration-500" />
                    <span>{route.to}</span>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-gray-50 text-gray-600 border border-gray-100">
                    <Tag className="h-3 w-3" />
                    {route.trips}
                  </span>
                </div>

                {/* Details */}
                <div className="space-y-3 mb-6 text-sm">
                  <div className="flex items-center text-gray-500 gap-2">
                    <Clock className="h-4 w-4 shrink-0 text-gray-400" />
                    <span>Duration: <strong className="text-gray-800 font-semibold">{route.duration}</strong></span>
                  </div>
                  <div className="flex items-center text-gray-500 gap-2">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-gray-400" />
                    <span>Class: <strong className="text-gray-800 font-semibold">{route.type}</strong></span>
                  </div>
                </div>
              </div>

              {/* Price & Action */}
              <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-gray-400 uppercase tracking-wider block">Starts from</span>
                  <span className="text-xl font-extrabold text-gray-900">{route.price}</span>
                </div>
                <a
                  href="#booking"
                  className="inline-flex items-center justify-center px-4 py-2.5 text-xs font-bold rounded-lg text-white bg-black hover:bg-gray-800 transition-colors duration-200"
                >
                  Book Now
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
