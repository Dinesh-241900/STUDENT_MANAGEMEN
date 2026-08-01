import React from 'react';

export type PointStyle = 'rainbow' | 'star' | 'ice_cream' | 'flower' | 'gem' | 'rocket' | 'apple';

export interface PointStyleConfig {
  style: PointStyle;
  icon: string;
  nameTamil: string;
  nameEnglish: string;
  badgeBg: string;
  textColor: string;
  borderColor: string;
}

export const POINT_STYLES: Record<PointStyle, PointStyleConfig> = {
  rainbow: {
    style: 'rainbow',
    icon: '🌈',
    nameTamil: 'வானவில் புள்ளிகள்',
    nameEnglish: 'Rainbow Points',
    badgeBg: 'bg-gradient-to-r from-red-500 via-yellow-500 to-indigo-500',
    textColor: 'text-amber-300',
    borderColor: 'border-amber-400',
  },
  star: {
    style: 'star',
    icon: '⭐',
    nameTamil: 'நட்சத்திர புள்ளிகள்',
    nameEnglish: 'Star Points',
    badgeBg: 'bg-gradient-to-r from-amber-400 to-yellow-500',
    textColor: 'text-amber-200',
    borderColor: 'border-amber-300',
  },
  ice_cream: {
    style: 'ice_cream',
    icon: '🍦',
    nameTamil: 'ஐஸ்கிரீம் புள்ளிகள்',
    nameEnglish: 'Ice Cream Points',
    badgeBg: 'bg-gradient-to-r from-pink-400 to-purple-500',
    textColor: 'text-pink-200',
    borderColor: 'border-pink-300',
  },
  flower: {
    style: 'flower',
    icon: '🌸',
    nameTamil: 'பூக்கள் புள்ளிகள்',
    nameEnglish: 'Flower Points',
    badgeBg: 'bg-gradient-to-r from-rose-400 to-rose-600',
    textColor: 'text-rose-200',
    borderColor: 'border-rose-300',
  },
  gem: {
    style: 'gem',
    icon: '💎',
    nameTamil: 'ரத்தினப் புள்ளிகள்',
    nameEnglish: 'Gem Points',
    badgeBg: 'bg-gradient-to-r from-cyan-400 to-blue-600',
    textColor: 'text-cyan-200',
    borderColor: 'border-cyan-300',
  },
  rocket: {
    style: 'rocket',
    icon: '🚀',
    nameTamil: 'ராக்கெட் புள்ளிகள்',
    nameEnglish: 'Rocket Points',
    badgeBg: 'bg-gradient-to-r from-indigo-500 to-purple-600',
    textColor: 'text-indigo-200',
    borderColor: 'border-indigo-300',
  },
  apple: {
    style: 'apple',
    icon: '🍎',
    nameTamil: 'ஆப்பிள் புள்ளிகள்',
    nameEnglish: 'Apple Points',
    badgeBg: 'bg-gradient-to-r from-red-500 to-orange-500',
    textColor: 'text-red-200',
    borderColor: 'border-red-300',
  },
};

export const getPointStyleForCategory = (category: string = ''): PointStyleConfig => {
  const catLower = category.toLowerCase();
  if (catLower.includes('letter') || catLower.includes('எழுத்து') || catLower.includes('alphabet')) {
    return POINT_STYLES.rainbow;
  }
  if (catLower.includes('fruit') || catLower.includes('பழங்கள்') || catLower.includes('food')) {
    return POINT_STYLES.star;
  }
  if (catLower.includes('animal') || catLower.includes('விலங்குகள்') || catLower.includes('bird')) {
    return POINT_STYLES.ice_cream;
  }
  if (catLower.includes('object') || catLower.includes('பொருள்கள்') || catLower.includes('house')) {
    return POINT_STYLES.flower;
  }
  if (catLower.includes('nature') || catLower.includes('இயற்கை') || catLower.includes('place')) {
    return POINT_STYLES.gem;
  }
  if (catLower.includes('sentence') || catLower.includes('வாக்கியம்')) {
    return POINT_STYLES.rocket;
  }
  return POINT_STYLES.star;
};
