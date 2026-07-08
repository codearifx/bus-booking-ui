import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you, ${formData.name}. We have received your inquiry and will contact you shortly.`);
    setFormData({ name: '', phone: '', message: '' });
  };

  return (
    <section id="contact" className="py-24 bg-gray-50 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left Column: Info */}
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-gray-500">
              Get in Touch
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-orange-900 tracking-tight mt-2 mb-6">
              Plan Your Journey with Us
            </h2>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-12">
              Have questions about bus rentals, group bookings, or routes? Our dedicated team is available to assist you. 
              Drop by our office or connect instantly via phone or email.
            </p>

            <div className="space-y-8">
              {/* Phone */}
              <div className="flex gap-4">
                <div className="p-3 bg-white rounded-xl border border-gray-100 shadow-sm text-gray-900 shrink-0 h-fit">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-1">
                    Call Us
                  </h4>
                  <p className="text-gray-900 text-sm font-semibold hover:underline">
                    <a href="tel:+919976809768">+91 9976809768</a>
                  </p>
                  <p className="text-gray-900 text-sm font-semibold hover:underline">
                    <a href="tel:+91 9791135678">+91 9791135678</a>
                  </p>
                  
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-4">
                <div className="p-3 bg-white rounded-xl border border-gray-100 shadow-sm text-gray-900 shrink-0 h-fit">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-1">
                    Email Address
                  </h4>
                  <p className="text-gray-900 text-sm font-semibold hover:underline">
                    <a href="mailto:maduraibalajetourstravels@gmail.com">maduraibalajetourstravels.com</a>
                  </p>
                </div>
              </div>

              {/* Address */}
              <div className="flex gap-4">
                <div className="p-3 bg-white rounded-xl border border-gray-100 shadow-sm text-gray-900 shrink-0 h-fit">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-1">
                    Main Office Address
                  </h4>
                  <p className="text-gray-900 text-sm font-semibold leading-relaxed max-w-sm">
G 14,Sriji Majestic Complex.Omni Bus Terminal Koyembedu Chennai,Tamil Nadu 600107,India                  </p>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex gap-4">
                <div className="p-3 bg-white rounded-xl border border-gray-100 shadow-sm text-gray-900 shrink-0 h-fit">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-1">
                    Working Hours
                  </h4>
                  <p className="text-gray-900 text-sm font-semibold">
                    Open 24 Hours / 7 Days a week
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-xl p-8 md:p-10">
            <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-black"></span>
              Send an Inquiry
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter your name"
                  className="w-full bg-gray-50 border border-gray-100 hover:border-gray-200 focus:border-black focus:ring-0 focus:outline-none rounded-xl px-4 py-3.5 text-sm font-medium transition-colors"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="Enter phone number"
                  className="w-full bg-gray-50 border border-gray-100 hover:border-gray-200 focus:border-black focus:ring-0 focus:outline-none rounded-xl px-4 py-3.5 text-sm font-medium transition-colors"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                  Message / Requirements
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows="4"
                  placeholder="Tell us about your trip (From, To, Date, Passengers...)"
                  className="w-full bg-gray-50 border border-gray-100 hover:border-gray-200 focus:border-black focus:ring-0 focus:outline-none rounded-xl px-4 py-3.5 text-sm font-medium transition-colors resize-none"
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-black text-white hover:bg-gray-800 font-semibold rounded-xl py-4 transition-all duration-200 flex items-center justify-center gap-2 shadow-sm hover:shadow"
              >
                <Send className="h-4 w-4" />
                Send Message
              </button>
            </form>
          </div>
        </div>

      </div>
    </section>
  );
}
