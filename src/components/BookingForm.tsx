/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Clock, User, Check, TicketCheck, Phone, Mail, FileText, ChevronRight, AlertCircle, MapPin } from 'lucide-react';
import { MassageService, Therapist, AddOn, Booking } from '../types';
import { THERAPISTS, ADD_ONS } from '../data';

interface BookingFormProps {
  selectedService: MassageService | null;
  onBookingSuccess: (booking: Booking) => void;
}

export default function BookingForm({ selectedService, onBookingSuccess }: BookingFormProps) {
  // Setup local client state
  const [selectedTherapistId, setSelectedTherapistId] = useState<string>('any');
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  
  // Client details
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');

  // Form error states
  const [error, setError] = useState<string | null>(null);

  // Generate next 7 days for the carousel
  const dateCarouselOptions = useMemo(() => {
    const dates = [];
    const today = new Date(2026, 6, 8); // Base current date: July 8, 2026
    const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    for (let i = 0; i < 7; i++) {
      const nextDate = new Date(today);
      nextDate.setDate(today.getDate() + i);

      const year = nextDate.getFullYear();
      const monthNum = String(nextDate.getMonth() + 1).padStart(2, '0');
      const dayNum = String(nextDate.getDate()).padStart(2, '0');
      const dateString = `${year}-${monthNum}-${dayNum}`;

      dates.push({
        dateString,
        dayName: daysOfWeek[nextDate.getDay()],
        dayOfMonth: nextDate.getDate(),
        monthLabel: months[nextDate.getMonth()],
      });
    }
    return dates;
  }, []);

  // Set default date
  React.useEffect(() => {
    if (dateCarouselOptions.length > 0 && !selectedDate) {
      setSelectedDate(dateCarouselOptions[0].dateString);
    }
  }, [dateCarouselOptions, selectedDate]);

  // Available slots
  const timeSlots = [
    '09:00 AM',
    '10:30 AM',
    '12:00 PM',
    '01:30 PM',
    '03:00 PM',
    '04:30 PM',
    '06:00 PM',
  ];

  // Dynamic price calculation
  const totalPrice = useMemo(() => {
    if (!selectedService) return 0;
    let price = selectedService.price;
    selectedAddOns.forEach((addonId) => {
      const addOn = ADD_ONS.find((a) => a.id === addonId);
      if (addOn) {
        price += addOn.price;
      }
    });
    return price;
  }, [selectedService, selectedAddOns]);

  const handleAddOnToggle = (addonId: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(addonId)
        ? prev.filter((id) => id !== addonId)
        : [...prev, addonId]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!selectedService) {
      setError('Please select a massage therapy service first.');
      return;
    }
    if (!selectedDate) {
      setError('Please select a preferred date.');
      return;
    }
    if (!selectedTime) {
      setError('Please select a preferred time slot.');
      return;
    }
    if (!clientName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!clientEmail.trim() || !clientEmail.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!clientPhone.trim()) {
      setError('Please enter your telephone number.');
      return;
    }
    if (!address.trim()) {
      setError('Please enter your complete home address (where therapist Nisar Awan will visit).');
      return;
    }

    const newBooking: Booking = {
      id: `booking-${Math.random().toString(36).substr(2, 9)}`,
      serviceId: selectedService.id,
      therapistId: selectedTherapistId,
      date: selectedDate,
      timeSlot: selectedTime,
      addOnIds: selectedAddOns,
      clientName,
      clientEmail,
      clientPhone,
      address,
      notes,
      totalPrice,
    };

    onBookingSuccess(newBooking);
  };

  return (
    <form
      id="booking-form"
      onSubmit={handleSubmit}
      className="bg-stone-50 border border-stone-200/60 rounded-2xl p-6 shadow-sm space-y-6"
    >
      <div>
        <h3 className="font-sans text-lg font-bold tracking-tight text-stone-800 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-stone-600" />
          Customize Your Wellness Session
        </h3>
        <p className="font-sans text-xs text-stone-500 mt-1">
          {selectedService
            ? `Scheduling: ${selectedService.name} (${selectedService.duration} mins)`
            : 'Please select a therapy from the service list above to customize your appointment.'}
        </p>
      </div>

      {selectedService ? (
        <div className="space-y-6">
          {/* 1. Date Selection Carousel */}
          <div>
            <label className="block font-sans text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-2.5">
              1. Select Date
            </label>
            <div className="flex gap-2.5 overflow-x-auto pb-1 scrollbar-thin scrollbar-thumb-stone-200">
              {dateCarouselOptions.map((opt) => {
                const isSelected = selectedDate === opt.dateString;
                return (
                  <button
                    id={`date-pill-${opt.dateString}`}
                    type="button"
                    key={opt.dateString}
                    onClick={() => setSelectedDate(opt.dateString)}
                    className={`flex-none flex flex-col items-center justify-center w-14 py-3 rounded-xl border transition-all ${
                      isSelected
                        ? 'bg-stone-800 text-white border-stone-800 shadow-sm'
                        : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-100/50'
                    }`}
                  >
                    <span className="font-sans text-[9px] uppercase tracking-wide opacity-75">
                      {opt.dayName}
                    </span>
                    <span className="font-sans text-lg font-bold my-0.5">
                      {opt.dayOfMonth}
                    </span>
                    <span className="font-sans text-[9px] tracking-wider font-semibold">
                      {opt.monthLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Time Selection Grid */}
          <div>
            <label className="block font-sans text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-2.5">
              2. Select Start Time
            </label>
            <div className="grid grid-cols-4 gap-2 sm:grid-cols-4">
              {timeSlots.map((time) => {
                const isSelected = selectedTime === time;
                return (
                  <button
                    id={`time-pill-${time.replace(/[: ]/g, '-')}`}
                    type="button"
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`font-sans text-xs font-semibold py-2 px-1 rounded-lg border text-center transition-all ${
                      isSelected
                        ? 'bg-stone-800 text-white border-stone-800 shadow-sm'
                        : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-100/50'
                    }`}
                  >
                    {time}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Therapist Selection */}
          <div>
            <label className="block font-sans text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-2.5">
              3. Choose Therapist
            </label>
            <div className="space-y-2">
              {/* Any Available option */}
              <div
                onClick={() => setSelectedTherapistId('any')}
                className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${
                  selectedTherapistId === 'any'
                    ? 'bg-stone-800 text-white border-stone-800'
                    : 'bg-white hover:bg-stone-50 border-stone-200 text-stone-800'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-semibold ${
                    selectedTherapistId === 'any' ? 'bg-stone-700' : 'bg-stone-100'
                  }`}>
                    <User className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="font-sans text-xs font-bold">Any Available Professional</h5>
                    <p className={`font-sans text-[10px] ${selectedTherapistId === 'any' ? 'text-stone-300' : 'text-stone-500'}`}>
                      Selects the first available expert for your timing
                    </p>
                  </div>
                </div>
                {selectedTherapistId === 'any' && <Check className="w-4 h-4 text-white" />}
              </div>

              {/* Explicit therapists */}
              {THERAPISTS.map((therapist) => {
                const isSelected = selectedTherapistId === therapist.id;
                return (
                  <div
                    id={`therapist-selector-${therapist.id}`}
                    key={therapist.id}
                    onClick={() => setSelectedTherapistId(therapist.id)}
                    className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-stone-800 text-white border-stone-800'
                        : 'bg-white hover:bg-stone-50 border-stone-200 text-stone-800'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={therapist.avatar}
                        alt={therapist.name}
                        referrerPolicy="no-referrer"
                        className="w-9 h-9 rounded-full object-cover border border-stone-300"
                      />
                      <div>
                        <h5 className="font-sans text-xs font-bold">
                          {therapist.name}
                        </h5>
                        <p className={`font-sans text-[10px] ${isSelected ? 'text-stone-300' : 'text-stone-500'}`}>
                          {therapist.role} • ★ {therapist.rating}
                        </p>
                      </div>
                    </div>
                    {isSelected && <Check className="w-4 h-4 text-white" />}
                  </div>
                );
              })}
            </div>
          </div>

          {/* 4. Enhancement Add-ons */}
          <div>
            <label className="block font-sans text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-2">
              4. Session Enhancements (Optional)
            </label>
            <div className="space-y-2">
              {ADD_ONS.map((addon) => {
                const isChecked = selectedAddOns.includes(addon.id);
                return (
                  <div
                    id={`addon-toggle-${addon.id}`}
                    key={addon.id}
                    onClick={() => handleAddOnToggle(addon.id)}
                    className={`flex items-start justify-between p-3 rounded-xl border cursor-pointer transition-all ${
                      isChecked
                        ? 'bg-stone-100 border-stone-300 text-stone-800'
                        : 'bg-white hover:bg-stone-50 border-stone-200'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <div className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center transition-all ${
                        isChecked ? 'bg-stone-800 border-stone-800 text-white' : 'border-stone-300 bg-white'
                      }`}>
                        {isChecked && <Check className="w-3 h-3" />}
                      </div>
                      <div>
                        <h5 className="font-sans text-xs font-semibold text-stone-800">
                          {addon.name}
                        </h5>
                        <p className="font-sans text-[10px] text-stone-500 leading-normal">
                          {addon.description}
                        </p>
                      </div>
                    </div>
                    <span className="font-sans text-xs font-bold text-stone-700 shrink-0 ml-2">
                      +₹{addon.price}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 5. Personal Details */}
          <div className="space-y-3.5 pt-2 border-t border-stone-200/60">
            <label className="block font-sans text-[11px] font-bold uppercase tracking-wider text-stone-500">
              5. Contact & Booking Details
            </label>
            
            <div className="space-y-3">
              <div className="relative">
                <User className="absolute left-3 top-2.5 h-4 w-4 text-stone-400" />
                <input
                  id="client-name-input"
                  type="text"
                  placeholder="Your Full Name"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full bg-white border border-stone-200 rounded-xl py-2 pl-9 pr-4 font-sans text-xs text-stone-800 focus:outline-none focus:ring-1 focus:ring-stone-400 focus:border-stone-400 placeholder:text-stone-400"
                />
              </div>

              <div className="relative">
                <Mail className="absolute left-3 top-2.5 h-4 w-4 text-stone-400" />
                <input
                  id="client-email-input"
                  type="email"
                  placeholder="Email Address"
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  className="w-full bg-white border border-stone-200 rounded-xl py-2 pl-9 pr-4 font-sans text-xs text-stone-800 focus:outline-none focus:ring-1 focus:ring-stone-400 focus:border-stone-400 placeholder:text-stone-400"
                />
              </div>

              <div className="relative">
                <Phone className="absolute left-3 top-2.5 h-4 w-4 text-stone-400" />
                <input
                  id="client-phone-input"
                  type="tel"
                  placeholder="Phone Number"
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                  className="w-full bg-white border border-stone-200 rounded-xl py-2 pl-9 pr-4 font-sans text-xs text-stone-800 focus:outline-none focus:ring-1 focus:ring-stone-400 focus:border-stone-400 placeholder:text-stone-400"
                />
              </div>

              <div className="relative">
                <MapPin className="absolute left-3 top-2.5 h-4 w-4 text-stone-400" />
                <input
                  id="client-address-input"
                  type="text"
                  placeholder="Your Home / Service Address (Where Nisar Awan will visit)"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-white border border-stone-200 rounded-xl py-2 pl-9 pr-4 font-sans text-xs text-stone-800 focus:outline-none focus:ring-1 focus:ring-stone-400 focus:border-stone-400 placeholder:text-stone-400"
                />
              </div>

              <div className="relative">
                <FileText className="absolute left-3 top-2.5 h-4 w-4 text-stone-400" />
                <textarea
                  id="client-notes-input"
                  placeholder="Special requests or medical focus areas (e.g., lower back knots, light pressure requested)..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={2}
                  className="w-full bg-white border border-stone-200 rounded-xl py-2 pl-9 pr-4 font-sans text-xs text-stone-800 focus:outline-none focus:ring-1 focus:ring-stone-400 focus:border-stone-400 placeholder:text-stone-400 resize-none"
                />
              </div>
            </div>
          </div>

          {/* Validation Error Alert */}
          {error && (
            <div className="flex items-center gap-2 text-rose-600 bg-rose-50 border border-rose-100 p-3 rounded-xl">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span className="font-sans text-xs font-semibold">{error}</span>
            </div>
          )}

          {/* At-Home Service Travel Payment Policy */}
          <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-xl space-y-3">
            <div>
              <h5 className="font-sans text-[11px] font-bold text-amber-800 uppercase tracking-wider flex items-center gap-1.5 mb-1">
                <MapPin className="w-3.5 h-3.5 text-amber-700" />
                At-Home Doorstep Service Terms
              </h5>
              <p className="font-sans text-[10px] text-amber-700 leading-normal">
                Specialist <strong>Nisar Awan</strong> will travel directly to your house to provide treatment. 
                <strong> Travel & conveyance expenses (Ana-Jana charges)</strong> are to be fully paid/reimbursed by the client directly to the therapist upon arrival.
              </p>
            </div>

            <div className="border-t border-amber-200/60 pt-2.5">
              <h5 className="font-sans text-[11px] font-bold text-emerald-800 uppercase tracking-wider flex items-center gap-1.5 mb-1">
                <Check className="w-3.5 h-3.5 text-emerald-700" />
                Payment Split Policy (भुगतान नियम)
              </h5>
              <p className="font-sans text-[10px] text-emerald-850 leading-relaxed font-semibold">
                • 50% payment location par pahunchne par (on arrival at your location)
              </p>
              <p className="font-sans text-[10px] text-emerald-850 leading-relaxed font-semibold">
                • 50% payment kaam khatam hone ke baad (after session completion)
              </p>
            </div>
            
            <div className="border-t border-amber-200/60 pt-2.5">
              <h5 className="font-sans text-[11px] font-bold text-stone-850 uppercase tracking-wider flex items-center gap-1.5 mb-1">
                <AlertCircle className="w-3.5 h-3.5 text-stone-700" />
                Service Scope Notice (ज़रूरी सूचना)
              </h5>
              <p className="font-sans text-[10.5px] text-stone-700 leading-relaxed">
                यहाँ <strong>सिर्फ और सिर्फ पूरे बदन की मालिश (Professional Full Body Massage Therapy Only)</strong> की जाएगी, इसके अलावा और कुछ नहीं। 
              </p>
              <p className="font-sans text-[10px] text-stone-600 mt-1 italic">
                बाकी किसी भी जानकारी या सवाल के लिए आप बेझिझक पहले <strong>कॉल करके पूछ लें (Baki baat call kar ke puch lo)</strong>.
              </p>
            </div>

            <div className="border-t border-amber-200/60 pt-2.5">
              <p className="font-sans text-[10.5px] text-red-700 font-bold leading-normal">
                ⚠️ ध्यान दें: Phone kar ke booking confirm karwani ho gi (बुकिंग फाइनल करने के लिए कॉल करना ज़रूरी है).
              </p>
            </div>
          </div>

          {/* Summary & Submit */}
          <div className="pt-4 border-t border-stone-200/80">
            <div className="flex justify-between items-center mb-4">
              <div>
                <span className="font-sans text-xs text-stone-500 font-medium">Massage Treatment Charge</span>
                <span className="block font-sans text-2xl font-extrabold text-stone-800">
                  ₹{totalPrice.toLocaleString()}
                </span>
              </div>
              <div className="text-right text-[10px] text-stone-500 font-medium font-sans">
                + travel cost paid directly • 50/50 payment split
              </div>
            </div>

            <button
              id="submit-booking-btn"
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-stone-800 hover:bg-stone-900 text-white font-sans text-xs font-bold tracking-wider uppercase py-3.5 px-6 rounded-xl transition-colors shadow-sm"
            >
              Submit & Call to Confirm Booking
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center text-center py-12 px-4 border border-dashed border-stone-200 rounded-xl bg-white">
          <Calendar className="w-10 h-10 text-stone-300 mb-3" />
          <h4 className="font-sans text-sm font-bold text-stone-700 mb-1">Select a Therapy</h4>
          <p className="font-sans text-xs text-stone-500 max-w-xs">
            Choose any massage service from the left grid or use the Mood Matcher above to begin personalizing your wellness journey.
          </p>
        </div>
      )}
    </form>
  );
}
