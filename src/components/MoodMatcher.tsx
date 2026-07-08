/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, Heart } from 'lucide-react';
import { MOOD_OPTIONS, MASSAGE_SERVICES } from '../data';
import { MoodOption } from '../types';

interface MoodMatcherProps {
  onSelectService: (serviceId: string) => void;
}

export default function MoodMatcher({ onSelectService }: MoodMatcherProps) {
  const [selectedMood, setSelectedMood] = useState<MoodOption | null>(null);

  const handleSelectMood = (mood: MoodOption) => {
    setSelectedMood(mood);
  };

  const recommendedService = selectedMood
    ? MASSAGE_SERVICES.find(s => s.id === selectedMood.recommendedServiceId)
    : null;

  return (
    <div id="mood-matcher-container" className="bg-stone-50 border border-stone-200/60 rounded-2xl p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-3">
        <Sparkles className="w-5 h-5 text-stone-600" />
        <h3 className="font-sans text-lg font-semibold tracking-tight text-stone-800">
          Personalized Mood Matcher
        </h3>
      </div>
      
      <p className="font-sans text-sm text-stone-600 mb-6 leading-relaxed">
        Tell us how your body and mind are feeling today, and we will tailor the perfect therapeutic massage and organic botanical essential oil blend for your session.
      </p>

      {/* Mood Selector Buttons */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        {MOOD_OPTIONS.map((mood) => {
          const isSelected = selectedMood?.id === mood.id;
          return (
            <button
              id={`mood-btn-${mood.id}`}
              key={mood.id}
              onClick={() => handleSelectMood(mood)}
              className={`flex flex-col items-center justify-center p-4 rounded-xl border text-center transition-all ${
                isSelected
                  ? `${mood.colorClass} border-current ring-1 ring-offset-2 ring-stone-400`
                  : 'bg-white hover:bg-stone-100/50 border-stone-200 text-stone-700'
              }`}
            >
              <span className="text-2xl mb-2 filter drop-shadow-sm">{mood.emoji}</span>
              <span className="font-sans text-xs font-semibold tracking-wide">
                {mood.label}
              </span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {selectedMood && recommendedService && (
          <motion.div
            id="mood-recommendation-panel"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="bg-white border border-stone-200/80 rounded-xl p-5 shadow-sm"
          >
            <div className="flex items-center gap-2 text-stone-500 mb-2">
              <Heart className="w-4 h-4 text-rose-400 fill-rose-400" />
              <span className="font-sans text-xs font-semibold tracking-wider uppercase text-stone-400">
                Your Curated Treatment Match
              </span>
            </div>

            <h4 className="font-sans text-base font-bold text-stone-900 mb-1">
              {recommendedService.name}
            </h4>
            
            <p className="font-sans text-xs text-stone-600 mb-4 leading-relaxed">
              {selectedMood.description}
            </p>

            <div className="border-t border-stone-100 pt-3 mb-4">
              <div className="flex justify-between text-xs mb-2">
                <span className="text-stone-500 font-medium">Session Focus:</span>
                <span className="text-stone-800 font-semibold text-right">
                  {recommendedService.benefits[0]}
                </span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-stone-500 font-medium">Recommended Botanical Oil:</span>
                <span className="text-stone-800 font-semibold italic text-right">
                  {selectedMood.essentialOil}
                </span>
              </div>
            </div>

            <button
              id="mood-apply-booking-btn"
              onClick={() => onSelectService(recommendedService.id)}
              className="w-full flex items-center justify-center gap-2 bg-stone-800 hover:bg-stone-900 text-white font-sans text-xs font-semibold tracking-wide py-2.5 px-4 rounded-lg transition-colors shadow-sm"
            >
              Select & Fill Booking Detail
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
