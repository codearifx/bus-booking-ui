import React from 'react';
import { Star, Quote } from 'lucide-react';

export default function Reviews() {
  const testimonials = [
    {
      name: 'Ramesh Kumar',
      role: 'Regular Traveler',
      initials: 'RK',
      rating: 5,
      review: 'Outstanding service! The sleeper coach from Madurai to Chennai was extremely clean, punctual, and the ride was exceptionally smooth. Highly recommended for family travel.'
    },
    {
      name: 'Priya Raghavan',
      role: 'Family Tour Organizer',
      initials: 'PR',
      rating: 5,
      review: 'We rented a luxury coach for our family temple tour around Madurai. The bus was in top condition, and the driver was highly professional and polite. Will book again.'
    },
    {
      name: 'David Selvam',
      role: 'Corporate Client',
      initials: 'DS',
      rating: 5,
      review: 'Balaje Travels has been handling our employee commute services. Extremely reliable, professional management, and excellent support team.'
    }
  ];

  return (
    <section id="reviews" className="py-24 bg-gray-50 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-gray-500">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-orange-500 tracking-tight mt-2 mb-4">
            Loved by Thousands of Passengers
          </h2>
          <p className="text-gray-600 text-sm sm:text-base">
            Read stories from travelers who experienced our high-quality service and premium fleet.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div 
              key={idx}
              className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm hover:shadow-md transition-all duration-300 relative flex flex-col justify-between"
            >
              {/* Quote Icon decoration */}
              <div className="absolute right-8 top-8 opacity-[0.04]">
                <Quote className="h-16 w-16 text-black" />
              </div>

              <div>
                {/* Rating */}
                <div className="flex items-center gap-1 mb-6">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-black text-black" />
                  ))}
                </div>

                {/* Review */}
                <p className="text-gray-600 text-sm leading-relaxed mb-8 italic">
                  "{t.review}"
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-4 pt-4 border-t border-gray-50">
                <div className="h-12 w-12 rounded-full bg-black text-white flex items-center justify-center font-bold text-sm tracking-wider shadow-sm shrink-0">
                  {t.initials}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm">{t.name}</h4>
                  <span className="text-xs text-gray-400 font-medium">{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
