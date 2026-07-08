import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Foot top */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Logo & Description */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center">
              <img src="/logo.png" alt="Balaje Tours & Travels" className="h-12 w-auto object-contain" />
            </div>
            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
              Safe, comfortable, and luxury coach travels across Tamil Nadu and Karnataka. Your trusted tour partner in Madurai since 2010.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-red-500 mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3.5 text-sm text-gray-600">
              <li>
                <a href="#home" className="hover:text-black transition-colors">Home</a>
              </li>
              <li>
                <a href="#routes" className="hover:text-black transition-colors">Popular Routes</a>
              </li>
              <li>
                <a href="#rental" className="hover:text-black transition-colors">Bus Rentals</a>
              </li>
              <li>
                <a href="#services" className="hover:text-black transition-colors">Our Services</a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-red-500 mb-6">
              Services
            </h4>
            <ul className="space-y-3.5 text-sm text-gray-600">
              <li>
                <a href="#services" className="hover:text-black transition-colors">Route Bus</a>
              </li>
              <li>
                <a href="#services" className="hover:text-black transition-colors">Wedding Travel</a>
              </li>
              <li>
                <a href="#services" className="hover:text-black transition-colors">Corporate Travel</a>
              </li>
              <li>
                <a href="#services" className="hover:text-black transition-colors">Tourist Packages</a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-red-500 mb-6">
              Contact Info
            </h4>
            <ul className="space-y-3.5 text-sm text-gray-600">
              <li className="flex gap-2">
                <MapPin className="h-5 w-5 text-gray-400 shrink-0" />
                <span>Opp. Periyar Bus Stand, Madurai, TN</span>
              </li>
              <li className="flex gap-2">
                <Phone className="h-5 w-5 text-gray-400 shrink-0" />
                <span>+91 9976809768</span>
              </li>
              <li className="flex gap-2">
                <Mail className="h-5 w-5 text-gray-400 shrink-0" />
                <span className="break-all">maduraibalajetourstravels.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer bottom */}
        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>
            &copy; {currentYear} Madurai Balaje Tours & Travels. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-black transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-black transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
