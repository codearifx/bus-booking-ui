import React from 'react';
import { Route, Key, Building2, GraduationCap, Heart, MapPin, ArrowUpRight } from 'lucide-react';

export default function Services() {
  const services = [
    {
      title: 'Route Bus Services',
      description: 'Daily scheduled operations connecting major South Indian cities on-time with high comfort.',
      icon: <Route className="h-6 w-6" />,
      tag: 'Daily Routes'
    },
    {
      title: 'Bus Rental',
      description: 'Flexible premium bus charters for family tours, local trips, and short/long duration rentals.',
      icon: <Key className="h-6 w-6" />,
      tag: 'Best Rates'
    },
    {
      title: 'Corporate Travel',
      description: 'Regular employee shuttle services and comfortable executive transportation for corporate meetings.',
      icon: <Building2 className="h-6 w-6" />,
      tag: 'B2B Solutions'
    },
    {
      title: 'School & College Trips',
      description: 'Safe, secure, and reliable transportation options for industrial visits and educational excursions.',
      icon: <GraduationCap className="h-6 w-6" />,
      tag: 'Certified Safe'
    },
    {
      title: 'Wedding Travel',
      description: 'Transport wedding parties and guests together with specialized luxury bus convoy packages.',
      icon: <Heart className="h-6 w-6" />,
      tag: 'Special Events'
    },
    {
      title: 'Tourist Packages',
      description: 'Curated group tours to scenic destinations, temples, and historical landmarks with tour guides.',
      icon: <MapPin className="h-6 w-6" />,
      tag: 'Custom Tours'
    }
  ];

  return (
    <section id="services" className="py-24 bg-gray-50 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-gray-500">
            What We Offer
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-orange-500 tracking-tight mt-2 mb-4">
            Our Travel Services
          </h2>
          <p className="text-gray-600 text-sm sm:text-base">
            From daily point-to-point routes to customized private rentals, we cater to all your transportation needs.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <div 
              key={idx} 
              className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Icon & Tag */}
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3 bg-gray-50 rounded-xl text-gray-900 group-hover:bg-black group-hover:text-white transition-all duration-300">
                    {service.icon}
                  </div>
                  <span className="text-xs font-semibold text-gray-400 bg-gray-50 px-3 py-1 rounded-full border border-gray-100">
                    {service.tag}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-gray-800">
                  {service.title}
                </h3>
                
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>

              <div className="pt-4 border-t border-gray-100">
                <a 
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-900 hover:text-gray-700 transition-colors uppercase tracking-wider group/link"
                >
                  Book / Inquire
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
