import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import QuickBooking from './components/QuickBooking';
import PopularRoutes from './components/PopularRoutes';
import WhyChooseUs from './components/WhyChooseUs';
import Services from './components/Services';
import Fleet from './components/Fleet';
import Reviews from './components/Reviews';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Map from './components/Map';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-gray-900 selection:bg-black selection:text-white antialiased">
      {/* Navigation */}
      <Navbar />

      {/* Hero Banner Section */}
      <Hero />

      {/* Quick Booking Bar */}
      <QuickBooking />

      {/* Popular Routes */}
      <PopularRoutes />

      {/* Core Values / Why Choose Us */}
      <WhyChooseUs />

      {/* Services Grid */}
      <Services />

      {/* Vehicles Fleet */}
      <Fleet />

      {/* Customer Testimonials */}
      <Reviews />

      {/* FAQ Accordion */}
      <FAQ />

      {/* Contact Details & Inquiry Form */}
      <Contact />

      {/* Map Section */}
      <Map />

      {/* Footer */}
      <Footer />

      {/* Floating Call-to-actions */}
      <FloatingActions />
    </div>
  );
}
