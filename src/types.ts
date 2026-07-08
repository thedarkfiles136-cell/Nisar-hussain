/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MassageService {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: number; // in minutes
  benefits: string[];
  suitableFor: string[];
  category: 'relaxation' | 'therapeutic' | 'specialty';
  oilRecommendation: string;
}

export interface Therapist {
  id: string;
  name: string;
  role: string;
  specialties: string[];
  rating: number;
  reviewsCount: number;
  avatar: string;
  bio: string;
}

export interface AddOn {
  id: string;
  name: string;
  price: number;
  description: string;
}

export interface Booking {
  id: string;
  serviceId: string;
  therapistId: string;
  date: string; // YYYY-MM-DD
  timeSlot: string; // HH:MM
  addOnIds: string[];
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  address: string;
  notes?: string;
  totalPrice: number;
}

export interface MoodOption {
  id: string;
  label: string;
  emoji: string;
  description: string;
  recommendedServiceId: string;
  essentialOil: string;
  colorClass: string;
}
