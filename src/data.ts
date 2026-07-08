/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MassageService, Therapist, AddOn, MoodOption } from './types';

export const MASSAGE_SERVICES: MassageService[] = [
  {
    id: 'swedish-serenity',
    name: 'Swedish Serenity Massage',
    description: 'A classic, gentle full-body therapy designed to melt away stress, improve blood circulation, and deliver a state of complete physical and mental relaxation.',
    price: 95,
    duration: 60,
    benefits: ['Relieves superficial muscle tension', 'Boosts lymphatic circulation', 'Deeply calms the nervous system'],
    suitableFor: ['First-time spa-goers', 'General stress relief', 'Mild muscle fatigue'],
    category: 'relaxation',
    oilRecommendation: 'Sweet Almond & Lavender Essential Oil'
  },
  {
    id: 'deep-tissue-relief',
    name: 'Deep Tissue Muscle Relief',
    description: 'Targeted therapy applying slow, deliberate, deep pressure to reach underlying muscle layers and connective tissue. Ideal for releasing chronic tightness and persistent knots.',
    price: 110,
    duration: 60,
    benefits: ['Releases chronic muscle knots', 'Improves joint range of motion', 'Helps recover from intense athletic activity'],
    suitableFor: ['Athletes and active individuals', 'People with chronic back or neck stiffness', 'Deep-pressure enthusiasts'],
    category: 'therapeutic',
    oilRecommendation: 'Arnica & Peppermint Deep Release Oil'
  },
  {
    id: 'sacred-hot-stone',
    name: 'Sacred Hot Stone Therapy',
    description: 'Smooth, heated basalt river stones are strategically placed on energy centers and integrated into massage strokes. The deep-penetrating heat loosens muscles and fosters a profound meditative state.',
    price: 130,
    duration: 75,
    benefits: ['Deep heat muscle relaxation', 'Enhances deep sleep quality', 'Balances physical and spiritual energy flow'],
    suitableFor: ['Highly stressed individuals', 'People sensitive to cold', 'Chronic anxiety relief'],
    category: 'specialty',
    oilRecommendation: 'Warm Jojoba & Sandalwood Oil'
  },
  {
    id: 'aromatherapy-fusion',
    name: 'Aromatherapy Herbal Fusion',
    description: 'A customized sensory journey utilizing high-grade, organic essential oils carefully blended to restore emotional harmony, alleviate physical tension, and revive energy.',
    price: 105,
    duration: 60,
    benefits: ['Restores emotional equilibrium', 'Reduces head and neck tension', 'Invigorates mental clarity or fosters deep rest'],
    suitableFor: ['Mood-based healing', 'Chronic sinus or stress headaches', 'Scent lovers looking for a sensory escape'],
    category: 'relaxation',
    oilRecommendation: 'Custom organic Blend (Ylang-Ylang, Bergamot & Chamomile)'
  },
  {
    id: 'zen-reflexology',
    name: 'Zen Meridian Reflexology',
    description: 'Focused pressure-point therapy targeting specific zones in the feet and hands corresponding to major organs and bodily systems, releasing blocked energy nationwide.',
    price: 80,
    duration: 45,
    benefits: ['Improves system-wide energy flow', 'Relieves heavy, fatigued feet', 'Reduces overall tension quickly'],
    suitableFor: ['On-the-go professionals', 'People who stand for long hours', 'Anyone seeking rapid stress relief'],
    category: 'specialty',
    oilRecommendation: 'Eucalyptus & Rosemary Revitalizing Gel'
  },
  {
    id: 'prenatal-nurture',
    name: 'Nurturing Prenatal Massage',
    description: 'A deeply comforting therapy specifically designed for expectant mothers (past their first trimester). Focuses on alleviating pregnancy discomforts, swelling, and back fatigue using supportive positioning.',
    price: 100,
    duration: 60,
    benefits: ['Relieves lower back and hip discomfort', 'Reduces ankle and leg fluid retention', 'Provides a safe, nurturing space for maternal rest'],
    suitableFor: ['Pregnant women in 2nd or 3rd trimester', 'Mothers-to-be seeking gentle relief'],
    category: 'relaxation',
    oilRecommendation: 'Hypoallergenic Grape seed & Calendula Oil'
  }
];

export const THERAPISTS: Therapist[] = [
  {
    id: 'aria-chen',
    name: 'Aria Chen, LMT',
    role: 'Senior Therapeutic Specialist',
    specialties: ['Deep Tissue', 'Myofascial Release', 'Sacred Hot Stone'],
    rating: 4.9,
    reviewsCount: 142,
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=256&h=256',
    bio: 'With over 8 years of clinical experience, Aria combines anatomical knowledge with therapeutic touch to release chronic holding patterns.'
  },
  {
    id: 'marcus-vance',
    name: 'Marcus Vance, LMT',
    role: 'Zen & Relaxation Expert',
    specialties: ['Swedish Serenity', 'Aromatherapy', 'Reflexology'],
    rating: 5.0,
    reviewsCount: 198,
    avatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=256&h=256',
    bio: 'Marcus is dedicated to creating a deeply peaceful cocoon for his clients, blending rhythmic Swedish flow with hand-selected botanical essences.'
  }
];

export const ADD_ONS: AddOn[] = [
  {
    id: 'lavender-steam',
    name: 'Lavender Facial Steam & Compress',
    price: 15,
    description: 'Hot towels infused with pure lavender distillate to open pores and soothe facial tension.'
  },
  {
    id: 'cbd-infusion',
    name: 'Premium Organic CBD Oil Upgrade',
    price: 25,
    description: 'Infusion of high-potency, cold-pressed CBD oil to accelerate deep tissue inflammation relief.'
  },
  {
    id: 'scalp-nourish',
    name: 'Nourishing Warm Oil Scalp Treatment',
    price: 20,
    description: 'A restorative massage of the scalp using a warm rosemary and argan oil conditioning blend.'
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
