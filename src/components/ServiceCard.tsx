/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Clock, CheckCircle2, UserCheck, Leaf, Sparkles } from 'lucide-react';
import { MassageService } from '../types';

interface ServiceCardProps {
  key?: string;
  service: MassageService;
  isSelected: boolean;
  onSelect: () => void;
}

export default function ServiceCard({ service, isSelected, onSelect }: ServiceCardProps) {
  return (
    <div
      id={`service-card-${service.id}`}
      onClick={onSelect}
      className={`group relative flex flex-col justify-between p-5 rounded-2xl border cursor-pointer transition-all duration-300 ${
        isSelected
          ? 'bg-stone-800 border-stone-800 text-white shadow-md'
          : 'bg-white hover:bg-stone-50 border-stone-200 text-stone-800 shadow-sm hover:shadow-md'
      }`}
    >
      {/* Category Indicator Tag */}
      <div className="flex items-center justify-between mb-3">
        <span
          className={`font-sans text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 rounded-full ${
            isSelected
              ? 'bg-stone-700 text-stone-100'
              : 'bg-stone-100 text-stone-600'
          }`}
        >
          {service.category}
        </span>
        <div className="flex items-center gap-1">
          <Clock className="w-3.5 h-3.5" />
          <span className="font-sans text-xs font-semibold">{service.duration} mins</span>
        </div>
      </div>

      {/* Title & Description */}
      <div className="mb-4">
        <h4 className="font-sans text-base font-bold tracking-tight mb-1 group-hover:text-stone-900 group-[.bg-stone-800]:text-white">
          {service.name}
        </h4>
        <p
          className={`font-sans text-xs leading-relaxed ${
            isSelected ? 'text-stone-300' : 'text-stone-600'
          }`}
        >
          {service.description}
        </p>
      </div>

      {/* Benefits */}
      <div className="border-t border-dashed my-3 pt-3 border-stone-200 group-[.bg-stone-800]:border-stone-700">
        <span className="block font-sans text-[10px] font-bold tracking-wider uppercase mb-1.5 opacity-80">
          Targeted Benefits
        </span>
        <ul className="space-y-1">
          {service.benefits.map((benefit, idx) => (
            <li key={idx} className="flex items-start gap-1.5 text-xs">
              <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${isSelected ? 'text-stone-300' : 'text-stone-500'}`} />
              <span className="opacity-90">{benefit}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Ideal For & Oil recommendation */}
      <div className="space-y-2 mb-4">
        <div className="flex items-start gap-1.5 text-xs">
          <UserCheck className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${isSelected ? 'text-stone-300' : 'text-stone-500'}`} />
          <span className="opacity-80">
            <strong>Ideal for:</strong> {service.suitableFor.join(', ')}
          </span>
        </div>
        <div className="flex items-start gap-1.5 text-xs">
          <Leaf className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${isSelected ? 'text-stone-300' : 'text-stone-500'}`} />
          <span className="opacity-80">
            <strong>Botanical Oil:</strong> {service.oilRecommendation}
          </span>
        </div>
      </div>

      {/* Price & Action button */}
      <div className="flex items-center justify-between border-t border-stone-100 group-[.bg-stone-800]:border-stone-700 pt-3">
        <div>
          <span className="block font-sans text-[9px] font-bold tracking-wider uppercase opacity-70">
            Investment
          </span>
          <span className="font-sans text-lg font-extrabold tracking-tight">
            ₹{service.price.toLocaleString()}
          </span>
        </div>
        
        <button
          id={`service-select-btn-${service.id}`}
          onClick={(e) => {
            e.stopPropagation();
            onSelect();
          }}
          className={`font-sans text-xs font-bold px-3.5 py-1.5 rounded-lg transition-colors ${
            isSelected
              ? 'bg-white text-stone-900 hover:bg-stone-100'
              : 'bg-stone-800 text-white hover:bg-stone-900'
          }`}
        >
          {isSelected ? 'Selected' : 'Book Session'}
        </button>
      </div>
    </div>
  );
}
