import React, { useState } from 'react';
import { Phone, MessageCircle, MapPin, X, ChevronUp } from 'lucide-react';

export default function FloatingActions() {
  const [isExpanded, setIsExpanded] = useState(false);

  const actions = [
    {
      name: 'WhatsApp Us',
      icon: <MessageCircle className="h-5 w-5" />,
      href: 'https://wa.me/919976809768',
      bgClass: 'hover:bg-green-500 hover:text-white',
      color: 'text-gray-700 bg-white'
    },
    {
      name: 'Call Support',
      icon: <Phone className="h-5 w-5" />,
      href: 'tel:+919976809768',
      bgClass: 'hover:bg-black hover:text-white',
      color: 'text-gray-700 bg-white'
    },
    {
      name: 'Google Maps Navigation',
      icon: <MapPin className="h-5 w-5" />,
      href: 'https://maps.google.com/?q=Periyar+Bus+Stand+Madurai',
      bgClass: 'hover:bg-blue-500 hover:text-white',
      color: 'text-gray-700 bg-white'
    },
    {
      name: 'Instagram',
      icon: (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      ),
      href: 'https://www.instagram.com/maduraibalajee/',
      bgClass: 'hover:bg-pink-500 hover:text-white',
      color: 'text-gray-700 bg-white'
    },
    {
      name: 'Facebook',
      icon: (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      ),
      href: 'https://facebook.com',
      bgClass: 'hover:bg-blue-700 hover:text-white',
      color: 'text-gray-700 bg-white'
    }
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Action Sub-buttons with expand animations */}
      <div className={`flex flex-col items-end gap-3 transition-all duration-300 ${
        isExpanded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
      }`}>
        {actions.map((act, idx) => (
          <a
            key={idx}
            href={act.href}
            target="_blank"
            rel="noopener noreferrer"
            title={act.name}
            className={`flex items-center justify-center h-12 w-12 rounded-full border border-gray-100 shadow-lg transition-all duration-300 ${act.color} ${act.bgClass} hover:scale-110`}
          >
            {act.icon}
          </a>
        ))}
      </div>

      {/* Main Trigger Toggle Button */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center justify-center h-14 w-14 rounded-full bg-black text-white shadow-xl hover:bg-gray-800 transition-all duration-300 hover:scale-105 focus:outline-none"
        title="Contact channels & Socials"
      >
        {isExpanded ? (
          <X className="h-6 w-6" />
        ) : (
          <div className="flex flex-col items-center">
            <ChevronUp className="h-4 w-4 animate-bounce" />
            <span className="text-[9px] font-bold tracking-tight uppercase leading-none mt-0.5">Contact</span>
          </div>
        )}
      </button>
    </div>
  );
}
