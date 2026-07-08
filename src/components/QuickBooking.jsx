import React, { useState } from 'react';
import { MapPin, Calendar, Users, Search } from 'lucide-react';

export default function QuickBooking() {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [date, setDate] = useState('');
  const [passengers, setPassengers] = useState('1');

  const popularCities = ['Madurai', 'Chennai', 'Bengaluru', 'Coimbatore', 'Salem', 'Trichy'];

  const handleSearch = (e) => {
    e.preventDefault();
    alert(`Searching buses from ${from || 'anywhere'} to ${to || 'anywhere'} on ${date || 'selected date'} for ${passengers} passenger(s).`);
  };

  return (
    <section id="booking" className="relative -mt-10 z-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-2xl p-6 md:p-8">
          <h3 className="text-lg font-bold text-yellow-500 mb-6 flex items-center gap-2">
            <span className="w-5 h-1 rounded-full bg-black "></span>
            Quick Bus Ticket Booking
          </h3>

          <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 gap-5 items-end">
            {/* From */}
            <div className="relative">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                From
              </label>
              <div className="relative">
                <select
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-100 hover:border-gray-200 focus:border-black focus:ring-0 focus:outline-none rounded-xl py-3.5 pl-11 pr-4 text-sm font-medium transition-colors cursor-pointer appearance-none"
                  required
                >
                  <option value="" disabled hidden>Select Source</option>
                  {popularCities.map((city) => (
                    <option key={`from-${city}`} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* To */}
            <div className="relative">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                To
              </label>
              <div className="relative">
                <select
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-100 hover:border-gray-200 focus:border-black focus:ring-0 focus:outline-none rounded-xl py-3.5 pl-11 pr-4 text-sm font-medium transition-colors cursor-pointer appearance-none"
                  required
                >
                  <option value="" disabled hidden>Select Destination</option>
                  {popularCities.map((city) => (
                    <option key={`to-${city}`} value={city} disabled={city === from}>
                      {city}
                    </option>
                  ))}
                </select>
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Travel Date */}
            <div className="relative">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                Travel Date
              </label>
              <div className="relative">
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full bg-gray-50 border border-gray-100 hover:border-gray-200 focus:border-black focus:ring-0 focus:outline-none rounded-xl py-3 pl-11 pr-4 text-sm font-medium transition-colors cursor-pointer"
                  required
                />
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Passengers */}
            <div className="relative">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                Passengers
              </label>
              <div className="relative">
                <select
                  value={passengers}
                  onChange={(e) => setPassengers(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-100 hover:border-gray-200 focus:border-black focus:ring-0 focus:outline-none rounded-xl py-3.5 pl-11 pr-4 text-sm font-medium transition-colors cursor-pointer appearance-none"
                >
                  {[1, 2, 3, 4, 5, 6].map((num) => (
                    <option key={num} value={num}>
                      {num} {num === 1 ? 'Passenger' : 'Passengers'}
                    </option>
                  ))}
                </select>
                <Users className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Search Button */}
            <div className="col-span-1 md:col-span-4 mt-2">
              <button
                type="submit"
                className="w-full bg-black text-white hover:bg-gray-800 focus:outline-none font-semibold rounded-xl py-4 transition-all duration-200 flex items-center justify-center gap-2 group shadow-sm hover:shadow"
              >
                <Search className="h-5 w-5" />
                Search Available Buses
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
