import React from 'react';
import { Shield, Sparkles, User, Tv, Wind, Battery, Armchair } from 'lucide-react';

export default function Fleet() {
  const fleetList = [
    {
      name: 'Sleeper Bus',
      description: 'Ultra-comfortable 2+1 double and single berths, ideal for peaceful overnight travel.',
      capacity: '30 Berths',
      amenities: ['AC', 'USB Charger', 'Reading Lights', 'Pillow & Blanket'],
      tag: 'Best for Night Trips'
    },
    {
      name: 'Seater Bus',
      description: 'Premium push-back seats with ample legroom and adjustable footrests for comfortable day trips.',
      capacity: '40 Seats',
      amenities: ['AC', 'Spacious Legroom', 'Reclining Seats', 'Audio System'],
      tag: 'Popular Choice'
    },
    {
      name: 'AC Coach',
      description: 'Heavy duty, smooth air-suspension coaches designed to absorb highway bumps effortlessly.',
      capacity: '45 Seats',
      amenities: ['AC', 'LED TV', 'Premium Audio', 'Air Suspension'],
      tag: 'Group Travel'
    },
    {
      name: 'Mini Bus',
      description: 'Compact yet spacious buses designed for family trips, wedding outings, or weekend getaways.',
      capacity: '21 Seats',
      amenities: ['AC', 'Music System', 'Pushback Seats', 'Ample Luggage space'],
      tag: 'Family Outings'
    },
    {
      name: 'Luxury Coach',
      description: 'The pinnacle of road travel. Executive class interiors, ambient lighting, and top-tier luxury.',
      capacity: '30 Executive Seats',
      amenities: ['Individual Screens', 'AC', 'Reclining Seats', 'Charging Ports'],
      tag: 'VIP Experience'
    }
  ];

  const amenityIcons = {
    'AC': <Wind className="h-4 w-4 text-gray-400" />,
    'USB Charger': <Battery className="h-4 w-4 text-gray-400" />,
    'Reading Lights': <Sparkles className="h-4 w-4 text-gray-400" />,
    'Pillow & Blanket': <Shield className="h-4 w-4 text-gray-400" />,
    'Spacious Legroom': <Armchair className="h-4 w-4 text-gray-400" />,
    'Reclining Seats': <Armchair className="h-4 w-4 text-gray-400" />,
    'Audio System': <Tv className="h-4 w-4 text-gray-400" />,
    'LED TV': <Tv className="h-4 w-4 text-gray-400" />,
    'Premium Audio': <Tv className="h-4 w-4 text-gray-400" />,
    'Air Suspension': <Shield className="h-4 w-4 text-gray-400" />,
    'Music System': <Tv className="h-4 w-4 text-gray-400" />,
    'Ample Luggage space': <Shield className="h-4 w-4 text-gray-400" />,
    'Individual Screens': <Tv className="h-4 w-4 text-gray-400" />,
    'Charging Ports': <Battery className="h-4 w-4 text-gray-400" />
  };

  return (
    <section id="rental" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-gray-500">
            Our Fleet
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-orange-500 tracking-tight mt-2 mb-4">
            Luxury Vehicles for Every Occasion
          </h2>
          <p className="text-gray-600 text-sm sm:text-base">
            Meticulously maintained, fully air-conditioned, and equipped with modern comforts for a premium travel experience.
          </p>
        </div>

        {/* Fleet Grid */}
        <div className="flex flex-wrap justify-center gap-8">
          {fleetList.map((vehicle, idx) => (
            <div 
              key={idx} 
              className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group w-full md:w-[calc(50%-16px)] lg:w-[calc(33.333%-21.33px)]"
            >
              <div>
                {/* Header info */}
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest bg-gray-50 border border-gray-100 px-2.5 py-1 rounded-full">
                      {vehicle.tag}
                    </span>
                    <h3 className="text-xl font-extrabold text-gray-900 mt-3">
                      {vehicle.name}
                    </h3>
                  </div>
                  <div className="flex items-center gap-1.5 text-gray-500 text-xs font-medium bg-gray-50 px-2.5 py-1.5 rounded-lg border border-gray-100">
                    <User className="h-4 w-4 text-gray-400" />
                    <span>{vehicle.capacity}</span>
                  </div>
                </div>

                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {vehicle.description}
                </p>

                {/* Amenities List */}
                <div className="space-y-2.5 mb-8">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">
                    Key Features
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {vehicle.amenities.map((amenity, key) => (
                      <div key={key} className="flex items-center gap-2 text-xs text-gray-600">
                        {amenityIcons[amenity] || <Shield className="h-3 w-3 text-gray-400" />}
                        <span>{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action */}
              <div className="pt-6 border-t border-gray-100">
                <a
                  href="#contact"
                  className="w-full text-center inline-flex items-center justify-center px-4 py-3 text-sm font-semibold rounded-xl text-black bg-white border border-gray-200 hover:border-black transition-all duration-200"
                >
                  Inquire Rates
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
