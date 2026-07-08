/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, MapPin, Phone, Clock, Compass, CalendarCheck2, Ticket, Printer, RotateCcw, AlertCircle, HeartHandshake } from 'lucide-react';
import { MASSAGE_SERVICES, THERAPISTS, ADD_ONS } from './data';
import { Booking } from './types';
import MoodMatcher from './components/MoodMatcher';
import ServiceCard from './components/ServiceCard';
import BookingForm from './components/BookingForm';
import ReviewSection from './components/ReviewSection';

export default function App() {
  const [selectedServiceId, setSelectedServiceId] = useState<string>('swedish-serenity');
  const [activeBooking, setActiveBooking] = useState<Booking | null>(null);

  // Find currently selected service details
  const selectedService = MASSAGE_SERVICES.find((s) => s.id === selectedServiceId) || null;

  const handleSelectService = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    // Smooth scroll down to the booking form on mobile
    const element = document.getElementById('booking-form-scroll-target');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookingSuccess = (booking: Booking) => {
    setActiveBooking(booking);
    // Smooth scroll up to see the receipt
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetBooking = () => {
    setActiveBooking(null);
    setSelectedServiceId('swedish-serenity');
  };

  return (
    <div id="main-spa-app" className="min-h-screen bg-stone-100/40 text-stone-900 selection:bg-stone-800 selection:text-white pb-16">
      
      {/* 1. Header & Brand Bar */}
      <header id="spa-header" className="bg-white border-b border-stone-200/60 sticky top-0 z-40 backdrop-blur-md bg-white/90">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Logo Brand */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center shadow-sm">
              <FlowerIcon className="w-5 h-5 text-stone-100" />
            </div>
            <div className="text-left">
              <h1 className="font-sans text-xl font-black tracking-widest text-stone-900 uppercase">
                Nirvana Home Massage
              </h1>
              <p className="font-sans text-[10px] font-bold tracking-wider text-stone-500 uppercase leading-none mt-0.5">
                Premium Doorstep At-Home Service
              </p>
            </div>
          </div>

          {/* Quick Stats/Hours */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs">
            <div className="flex items-center gap-1.5 text-stone-600 bg-stone-100 px-3 py-1.5 rounded-full">
              <Clock className="w-3.5 h-3.5 text-stone-500" />
              <span className="font-semibold">Flexible Bookings Daily</span>
            </div>
            
            <div className="flex items-center gap-1.5 text-stone-600 bg-stone-100 px-3 py-1.5 rounded-full">
              <MapPin className="w-3.5 h-3.5 text-stone-500" />
              <span className="font-semibold">At-Home Service (We Travel To You)</span>
            </div>

            <div className="flex items-center gap-1.5 text-stone-600 bg-stone-100 px-3 py-1.5 rounded-full">
              <Phone className="w-3.5 h-3.5 text-stone-500" />
              <span className="font-bold">+91 7051752305</span>
            </div>

            <div className="flex items-center gap-1.5 text-stone-600 bg-stone-100 px-3 py-1.5 rounded-full">
              <span className="font-bold text-stone-500 font-mono">@</span>
              <span className="font-semibold text-stone-700">nisarawan391@gmail.com</span>
            </div>
          </div>

        </div>
      </header>

      {/* 2. Main Content Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT PANEL: Hero Banner, Mood Matcher, Service Catalog, reviews */}
          <section className="lg:col-span-7 space-y-8">
            
            {/* Visual Hero Display Banner */}
            <div id="visual-hero-banner" className="relative rounded-3xl overflow-hidden shadow-sm aspect-[21/9] bg-stone-900">
              <img
                src="/src/assets/images/spa_hero_1783523213372.jpg"
                alt="Serene spa setting"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/45 to-transparent flex flex-col justify-end p-6 sm:p-8">
                <span className="font-sans text-[10px] font-bold tracking-widest text-emerald-400 uppercase mb-1">
                  A sanctuary for holistic healing
                </span>
                <h2 className="font-sans text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight max-w-lg">
                  Reclaim Your Body’s Natural Harmony
                </h2>
                <p className="font-sans text-xs text-stone-300 max-w-md mt-1.5 leading-relaxed">
                  Every stroke, heated stone, and botanical essence is chosen with medical-grade expertise to melt muscular tension, clear your mind, and restore vitality.
                </p>
              </div>
            </div>

            {/* Service Scope Notice Alert Block */}
            <div id="service-scope-alert" className="bg-stone-50 border-l-4 border-stone-800 rounded-r-2xl p-5 shadow-sm space-y-2">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-stone-800 shrink-0" />
                <h4 className="font-sans text-sm font-bold text-stone-850 tracking-tight uppercase">
                  Service Scope & Terms (ज़रूरी सूचना)
                </h4>
              </div>
              <p className="font-sans text-xs text-stone-700 leading-relaxed">
                यहाँ <strong>सिर्फ और सिर्फ पूरे बदन की मालish (Professional Full Body Massage Therapy)</strong> की जाएगी, इसके अलावा और कुछ नहीं। हम पूरी तरह से पेशेवर और स्वास्थ्य-संबंधित मालिश सेवाएं प्रदान करते हैं।
              </p>
              <div className="bg-stone-200/55 p-3 rounded-xl border border-stone-200/40 text-[11.5px] text-stone-800">
                💬 <strong>बाकी कोई भी सवाल या जानकारी चाहिए?</strong> कृपया बेझिझक पहले हमें कॉल करके विस्तार से पूछ लें: 
                <span className="block mt-1 font-bold text-stone-950 font-sans text-xs">
                  📞 Call Nisar Awan at: +91 7051752305 (Baki baat call kar ke puch lo)
                </span>
              </div>
            </div>

            {/* Mood Matcher (Dynamic Recommendation) */}
            <MoodMatcher onSelectService={handleSelectService} />

            {/* Service Directory Section */}
            <div id="service-directory-section" className="space-y-4">
              <div>
                <h3 className="font-sans text-lg font-bold tracking-tight text-stone-800 flex items-center gap-2">
                  <Compass className="w-5 h-5 text-stone-600" />
                  Explore Specialized Therapies
                </h3>
                <p className="font-sans text-xs text-stone-500 mt-0.5">
                  Click on any treatment to view details and customize your healing session.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {MASSAGE_SERVICES.map((service) => (
                  <ServiceCard
                    key={service.id}
                    service={service}
                    isSelected={selectedServiceId === service.id}
                    onSelect={() => handleSelectService(service.id)}
                  />
                ))}
              </div>
            </div>

            {/* Client Experiences and Review Component */}
            <ReviewSection />

          </section>

          {/* RIGHT PANEL: Sticky Booking Form / Receipt Ticket */}
          <aside className="lg:col-span-5">
            <div id="booking-form-scroll-target" className="sticky top-24">
              
              <AnimatePresence mode="wait">
                {!activeBooking ? (
                  // Active Booking Input Form
                  <motion.div
                    key="booking-form-view"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                  >
                    <BookingForm
                      selectedService={selectedService}
                      onBookingSuccess={handleBookingSuccess}
                    />
                  </motion.div>
                ) : (
                  // Premium Digital Wellness Receipt Card
                  <motion.div
                    id="booking-confirmation-receipt"
                    key="booking-success-view"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -30 }}
                    className="bg-stone-900 text-stone-100 rounded-3xl p-6 shadow-xl border border-stone-800 relative overflow-hidden"
                  >
                    {/* Decorative Top Stamp */}
                    <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-emerald-500 via-emerald-400 to-teal-500" />

                    <div className="text-center py-4">
                      <div className="w-12 h-12 bg-amber-500/10 border border-amber-500/30 rounded-full flex items-center justify-center mx-auto mb-3">
                        <Phone className="w-6 h-6 text-amber-400 animate-pulse" />
                      </div>
                      <h3 className="font-sans text-lg font-black tracking-tight text-white">
                        Call to Confirm Booking!
                      </h3>
                      <p className="font-sans text-xs text-amber-400 font-bold mt-1.5 max-w-xs mx-auto uppercase tracking-wide">
                        ⚠️ Phone kar ki booking karwani ho gi
                      </p>
                      <p className="font-sans text-[11px] text-stone-300 mt-1 max-w-xs mx-auto leading-relaxed">
                        Your request has been submitted. You must call <strong>Nisar Awan</strong> to confirm your doorstep service.
                      </p>
                      <div className="mt-3.5">
                        <a 
                          href="tel:+917051752305"
                          className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-sans text-xs font-extrabold tracking-wider uppercase py-2.5 px-5 rounded-xl transition-all shadow-md"
                        >
                          📞 Call +91 7051752305 Now
                        </a>
                      </div>
                    </div>

                    {/* Ticket tear pattern */}
                    <div className="border-t border-dashed border-stone-800 my-4" />

                    {/* Receipt Details */}
                    <div className="space-y-3.5 text-xs font-sans">
                      <div className="flex justify-between items-center bg-stone-800/40 p-2.5 rounded-xl border border-stone-800">
                        <span className="text-stone-400">Reservation Ticket:</span>
                        <span className="font-mono font-bold tracking-wider text-stone-200">
                          {activeBooking.id.toUpperCase()}
                        </span>
                      </div>

                      <div className="flex justify-between">
                        <span className="text-stone-400">Guest Name:</span>
                        <span className="font-bold text-white">{activeBooking.clientName}</span>
                      </div>

                      <div className="flex justify-between">
                        <span className="text-stone-400">Home Address:</span>
                        <span className="font-bold text-amber-300 text-right max-w-[180px] break-words">{activeBooking.address}</span>
                      </div>

                      <div className="flex justify-between">
                        <span className="text-stone-400">Treatment:</span>
                        <span className="font-bold text-emerald-300 text-right">
                          {selectedService?.name}
                        </span>
                      </div>

                      <div className="flex justify-between">
                        <span className="text-stone-400">Duration:</span>
                        <span className="font-bold text-stone-200">{selectedService?.duration} minutes</span>
                      </div>

                      <div className="flex justify-between">
                        <span className="text-stone-400">Therapist:</span>
                        <span className="font-bold text-stone-200">
                          {activeBooking.therapistId === 'any'
                            ? 'Any Available Professional'
                            : THERAPISTS.find((t) => t.id === activeBooking.therapistId)?.name}
                        </span>
                      </div>

                      <div className="flex justify-between">
                        <span className="text-stone-400">Date:</span>
                        <span className="font-bold text-stone-200">
                          {(() => {
                            const dateObj = new Date(activeBooking.date);
                            return dateObj.toLocaleDateString('en-US', {
                              weekday: 'long',
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric',
                            });
                          })()}
                        </span>
                      </div>

                      <div className="flex justify-between">
                        <span className="text-stone-400">Time:</span>
                        <span className="font-bold text-emerald-300">{activeBooking.timeSlot}</span>
                      </div>

                      {/* Addons summary */}
                      {activeBooking.addOnIds.length > 0 && (
                        <div className="pt-2 border-t border-stone-800/60">
                          <span className="block text-[10px] font-bold text-stone-400 uppercase tracking-wider mb-1">
                            Selected Enhancements:
                          </span>
                          <ul className="space-y-1 text-stone-300 bg-stone-850 p-2 rounded-lg">
                            {activeBooking.addOnIds.map((addonId) => {
                              const ad = ADD_ONS.find((a) => a.id === addonId);
                              return (
                                <li key={addonId} className="flex justify-between text-[11px]">
                                  <span>• {ad?.name}</span>
                                  <span className="font-semibold text-stone-400">+₹{ad?.price}</span>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      )}

                      {/* Notes Summary */}
                      {activeBooking.notes && (
                        <div className="pt-2 border-t border-stone-800/60">
                          <span className="block text-[10px] font-bold text-stone-400 uppercase tracking-wider mb-1">
                            Notes for Therapist:
                          </span>
                          <p className="text-[11px] text-stone-400 leading-normal bg-stone-850 p-2 rounded-lg italic">
                            "{activeBooking.notes}"
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="border-t border-dashed border-stone-800 my-5" />

                    {/* Interactive Wellness Suggestion Card */}
                    <div className="bg-emerald-950/20 border border-emerald-900/40 rounded-xl p-4 mb-6">
                      <div className="flex items-center gap-1.5 text-emerald-400 mb-1">
                        <HeartHandshake className="w-4 h-4 shrink-0" />
                        <span className="font-sans text-[10px] font-bold uppercase tracking-wider">
                          Nirvana Wellness Tip
                        </span>
                      </div>
                      <p className="font-sans text-xs text-stone-300 leading-relaxed">
                        {selectedServiceId === 'deep-tissue-relief'
                          ? 'Deep tissue massage releases metabolic waste. We strongly recommend drinking 2 glasses of warm water immediately following your session to optimize muscle hydration and prevent minor soreness.'
                          : selectedServiceId === 'sacred-hot-stone'
                          ? 'The therapeutic heat continues to soothe your muscles. Please avoid cool showers or swimming for 3 hours after your stones session to allow your internal thermoregulation to settle.'
                          : 'To prolong the benefits of your custom organic aromatherapy treatment, try to leave the botanical oils on your skin for at least 4 hours before bathing to allow deep transdermal nourishment.'}
                      </p>
                    </div>

                     {/* Total investment indicator */}
                    <div className="flex flex-col gap-2 mb-6 px-1 border-t border-stone-800/60 pt-4">
                      <div className="flex justify-between items-center">
                        <div>
                          <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider">Massage Treatment Fee</span>
                          <span className="block text-2xl font-black text-white">₹{activeBooking.totalPrice.toLocaleString()}</span>
                        </div>
                        <span className="text-[11px] text-emerald-400 bg-emerald-950/40 border border-emerald-900 px-3 py-1.5 rounded-lg font-semibold">
                          50% + 50% Payment Plan
                        </span>
                      </div>
                      <div className="bg-stone-800/50 border border-stone-800/80 rounded-xl p-2.5 text-[10.5px] text-stone-300 space-y-1">
                        <p className="font-semibold text-emerald-400">💰 payment scheme:</p>
                        <p>• <strong>50% payment</strong> location par pahunchne par (on arrival)</p>
                        <p>• <strong>50% payment</strong> kaam khatam hone ke baad (on completion)</p>
                      </div>
                    </div>

                    {/* Success Actions */}
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        id="print-receipt-btn"
                        onClick={() => window.print()}
                        className="flex items-center justify-center gap-1.5 bg-stone-800 hover:bg-stone-750 text-stone-200 font-sans text-xs font-semibold py-2.5 px-4 rounded-xl transition-colors border border-stone-700"
                      >
                        <Printer className="w-4 h-4" />
                        Print Card
                      </button>

                      <button
                        id="book-another-btn"
                        onClick={handleResetBooking}
                        className="flex items-center justify-center gap-1.5 bg-stone-200 hover:bg-stone-100 text-stone-900 font-sans text-xs font-bold py-2.5 px-4 rounded-xl transition-colors"
                      >
                        <RotateCcw className="w-4 h-4" />
                        Reschedule
                      </button>
                    </div>

                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </aside>

        </div>
      </main>

    </div>
  );
}

// Custom simple inline Flower/Lotus SVG helper
function FlowerIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="M12 8a2.5 2.5 0 0 0-2.5 2.5c0 1.5 1.5 3 2.5 4 1-.9 2.5-2.5 2.5-4A2.5 2.5 0 0 0 12 8z" />
    </svg>
  );
}
