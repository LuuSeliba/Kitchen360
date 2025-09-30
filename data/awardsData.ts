
import React from 'react';
import { Heart } from '../components/AwardIcons';

export interface Award {
  id: string;
  icon: React.FC<{ className?: string }>;
  title: string;
  description: string;
  issuer: string;
  year: number;
}

const commonAward = {
  icon: Heart,
  title: 'CLIENT CHOICE AWARD 2025',
  issuer: 'Bloemfontein',
  year: 2025,
  description: 'Voted by our valued clients for outstanding service and unforgettable dining experiences.',
};

export const allAwards: Award[] = [
  { ...commonAward, id: 'client-choice-1' },
  { ...commonAward, id: 'client-choice-2' },
  { ...commonAward, id: 'client-choice-3' },
  { ...commonAward, id: 'client-choice-4' },
  { ...commonAward, id: 'client-choice-5' },
  { ...commonAward, id: 'client-choice-6' },
];
