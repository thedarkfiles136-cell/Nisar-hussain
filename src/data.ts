/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MassageService, Therapist, AddOn, MoodOption } from './types';

export const MASSAGE_SERVICES: MassageService[] = [
  {
    id: 'swedish-serenity',
    name: 'Swedish Serenity (At-Home Service)',
    description: 'A classic, highly relaxing 1-hour full-body massage delivered directly in the comfort of your home. Perfect for melting away mental stress and superficial muscle stiffness.',
    price: 5000,
    duration: 60,
    benefits: ['Deep muscle relaxation', 'Boosts blood circulation', 'Complete comfort of your home'],
    suitableFor: ['First-time clients', 'General stress relief', 'Overcoming body fatigue'],
    category: 'relaxation',
    oilRecommendation: 'Organic Lavender & Sweet Almond Oil'
  },
  {
    id: 'deep-tissue-relief',
    name: 'Deep Tissue Muscle Relief (At-Home Service)',
    description: 'Focused 1-hour deep-pressure therapeutic massage to reach underlying muscle layers. Ideal for releasing chronic tightness, stiff shoulders, and back knots.',
    price: 5000,
    duration: 60,
    benefits: ['Releases back and neck tension', 'Dissolves stubborn muscle knots', 'Restores natural mobility'],
    suitableFor: ['Athletes and active individuals', 'People with chronic back stiffness', 'Deep-pressure lovers'],
    category: 'therapeutic',
    oilRecommendation: 'Therapeutic Arnica & Peppermint Oil Blend'
  },
  {
    id: 'sacred-hot-stone',
    name: 'Sacred Hot Stone Therapy (At-Home Service)',
    description: 'Heated stones are integrated with rhythmic strokes to deliver deeply penetrating warmth. Restores energy flow and provides profound muscular release.',
    price: 5000,
    duration: 60,
    benefits: ['Deep penetrating heat therapy', 'Calms the nervous system', 'Induces deep restorative sleep'],
    suitableFor: ['Highly stressed individuals', 'Cold-sensitive bodies', 'Aching muscles'],
    category: 'specialty',
    oilRecommendation: 'Warm Sesame & Sandalwood Oil'
  },
  {
    id: 'aromatherapy-fusion',
    name: 'Aromatherapy Herbal Fusion (At-Home Service)',
    description: 'A sensory 1-hour healing journey using custom organic botanical oils. Relaxing stroke work tailored to balance your body and peace of mind.',
    price: 5000,
    duration: 60,
    benefits: ['Balances mood and energy', 'Relieves mental fatigue', 'Deep hydration for the skin'],
    suitableFor: ['Aromatherapy enthusiasts', 'Anxiety and stress relief', 'Restoring mental clarity'],
    category: 'relaxation',
    oilRecommendation: 'Custom Organic Botanical Oil Blend'
  }
];

export const THERAPISTS: Therapist[] = [
  {
    id: 'nisar-awan',
    name: 'Nisar Awan, LMT',
    role: 'Lead Healing & Massage Specialist',
    specialties: ['Swedish Massage', 'Deep Tissue Therapy', 'Aromatherapy', 'Sacred Hot Stone'],
    rating: 5.0,
    reviewsCount: 245,
    avatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=256&h=256',
    bio: 'Lead therapist with years of clinical expertise. Nisar specializes in premium, professional home-service therapy, bringing complete rejuvenation and healing to your doorstep.'
  }
];

export const ADD_ONS: AddOn[] = [
  {
    id: 'travel-reimbursement',
    name: 'Standard Travel Fee (Paid to Therapist)',
    price: 0,
    description: 'Required: Travel expenses (transportation/conveyance cost) must be paid separately on arrival.'
  },
  {
    id: 'lavender-steam',
    name: 'Lavender Facial Warm Compress',
    price: 500,
    description: 'Hot towels infused with organic lavender to open pores and soothe facial tension.'
  },
  {
    id: 'scalp-nourish',
    name: 'Nourishing Warm Oil Scalp Massage',
    price: 800,
    description: 'Restorative massage of the scalp using a warm argan & rosemary oil blend.'
  }
];

export const MOOD_OPTIONS: MoodOption[] = [
  {
    id: 'stressed',
    label: 'Overwhelmed & Stressed',
    emoji: '🧘‍♀️',
    description: 'Your mind is racing, neck is stiff, and you feel the weight of busy schedules.',
    recommendedServiceId: 'swedish-serenity',
    essentialOil: 'Lavender & Chamomile',
    colorClass: 'bg-emerald-50 text-emerald-800 border-emerald-200'
  },
  {
    id: 'sore',
    label: 'Sore Muscles & Knotty',
    emoji: '🏋️‍♂️',
    description: 'You have localized muscle knots, physical fatigue from workouts, or poor posture.',
    recommendedServiceId: 'deep-tissue-relief',
    essentialOil: 'Arnica & Wintergreen',
    colorClass: 'bg-blue-50 text-blue-800 border-blue-200'
  },
  {
    id: 'exhausted',
    label: 'Deeply Exhausted & Cold',
    emoji: '☕',
    description: 'You feel low on energy, emotionally drained, or physically chilled and sluggish.',
    recommendedServiceId: 'sacred-hot-stone',
    essentialOil: 'Sandalwood & Sweet Orange',
    colorClass: 'bg-amber-50 text-amber-800 border-amber-200'
  },
  {
    id: 'anxious',
    label: 'Anxious & Over-analytical',
    emoji: '🍃',
    description: 'Your nervous system is on high alert; you need a gentle sensory cocoon to reset.',
    recommendedServiceId: 'aromatherapy-fusion',
    essentialOil: 'Ylang-Ylang & Frankincense',
    colorClass: 'bg-teal-50 text-teal-800 border-teal-200'
  }
];

export const REVIEWS = [
  {
    id: 'rev-1',
    name: 'Evelyn K.',
    rating: 5,
    text: 'The Swedish Serenity massage was exactly what I needed after an intense work week. The atmosphere here is deeply peaceful, with beautiful design touches and soft lighting. Truly first-class therapeutic healing.',
    date: 'June 24, 2026'
  },
  {
    id: 'rev-2',
    name: 'Jordan M.',
    rating: 5,
    text: 'Aria Chen is a miracle worker. The Deep Tissue massage got rid of a shoulder knot I’ve been struggling with for months. I love the warm oil scalp add-on—absolutely heavenly.',
    date: 'July 2, 2026'
  }
];
