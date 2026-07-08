import React from 'react';
import { ShieldAlert, Sparkles, UserCheck, Headset, ShieldCheck } from 'lucide-react';

export default function WhyChooseUs() {
  const features = [
    {
      icon: <ShieldCheck className="h-6 w-6 text-gray-900" />,
      title: 'Safe Journey',
      description: 'Your safety is our absolute priority. Our buses undergo rigorous maintenance checks before every single departure.'
    },
    {
      icon: <Sparkles className="h-6 w-6 text-gray-900" />,
      title: 'Luxury Buses',
      description: 'Equipped with spacious push-back seats, modern AC systems, charging points, and clean sleeper berths.'
    },
    {
      icon: <UserCheck className="h-6 w-6 text-gray-900" />,
      title: 'Professional Drivers',
      description: 'Highly trained, licensed, and experienced drivers who prioritize passengers safety and punctual arrivals.'
    },
    {
      icon: <Headset className="h-6 w-6 text-gray-900" />,
      title: '24/7 Customer Support',
      description: 'Dedicated customer helpline and ticketing assistance available around the clock to assist you with inquiries.'
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-gray-500">
            Our Commitments
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-orange-500 tracking-tight mt-2 mb-4">
            Why Travel With Us?
          </h2>
          <p className="text-gray-600 text-sm sm:text-base">
            We are dedicated to providing the highest standards of safety, passenger comfort, and reliable scheduling.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <div 
              key={idx} 
              className="group p-8 rounded-2xl border border-gray-100 bg-white hover:border-black transition-all duration-300 shadow-sm"
            >
              {/* Icon Frame */}
              <div className="inline-flex items-center justify-center p-3.5 bg-gray-50 rounded-xl mb-6 group-hover:bg-black group-hover:text-white transition-all duration-300">
                {React.cloneElement(feature.icon, {
                  className: "h-6 w-6 transition-colors duration-300 group-hover:text-white"
                })}
              </div>
              
              <h3 className="text-lg font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>
              
              <p className="text-gray-600 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
