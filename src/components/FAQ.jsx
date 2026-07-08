import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: 'How do I book a private bus charter or rental?',
      answer: 'Booking a private bus is simple. You can fill out the contact form below with your journey details, call our support desk, or tap the WhatsApp floating icon for an instant quotation based on your group size and route.'
    },
    {
      question: 'What is the ticket cancellation policy?',
      answer: 'Cancellations made 24 hours or more before departure receive a 90% refund. Cancellations between 12 and 24 hours receive a 50% refund. Within 12 hours of departure, tickets are non-refundable.'
    },
    {
      question: 'Are blankets, pillows, and water bottles provided?',
      answer: 'Yes! All our premium AC Sleeper services include complimentary fresh pillows, blankets, and mineral water bottles for a comfortable overnight experience.'
    },
    {
      question: 'Can I customize the tourist packages?',
      answer: 'Absolutely. We specialize in custom temple tours around Madurai, corporate team-building events, and wedding transport. Share your itinerary in the contact form, and we will customize it.'
    },
    {
      question: 'What safety measures are in place on your buses?',
      answer: 'All our vehicles are equipped with GPS tracking, speed governors, fire extinguishers, first-aid kits, and dual-driver systems for long routes. Our drivers undergo regular health and safety training.'
    }
  ];

  const toggleAccordion = (idx) => {
    setActiveIndex(activeIndex === idx ? null : idx);
  };

  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-gray-500">
            Common Inquiries
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-orange-500 tracking-tight mt-2 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-600 text-sm sm:text-base">
            Find answers to common questions about ticket bookings, coach rentals, and travel safety.
          </p>
        </div>

        {/* Accordion Stack */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = activeIndex === idx;
            return (
              <div 
                key={idx}
                className="border border-gray-100 rounded-2xl bg-white overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none transition-colors hover:bg-gray-50"
                >
                  <span className="font-bold text-gray-900 text-sm sm:text-base">
                    {faq.question}
                  </span>
                  <div className="p-1 bg-gray-50 rounded-lg border border-gray-100 shrink-0">
                    {isOpen ? (
                      <Minus className="h-4 w-4 text-gray-900" />
                    ) : (
                      <Plus className="h-4 w-4 text-gray-900" />
                    )}
                  </div>
                </button>
                
                {/* Answer Box */}
                <div 
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${
                    isOpen ? 'max-h-60 border-t border-gray-50' : 'max-h-0'
                  }`}
                >
                  <p className="p-6 text-gray-600 text-sm leading-relaxed bg-gray-50/50">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
