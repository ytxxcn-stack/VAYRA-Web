export interface Ingredient {
  name: string;
  thaiName: string;
  description: string;
  benefit: string;
  category: 'soothing' | 'barrier' | 'anti-aging' | 'brightening' | 'antioxidant';
  icon: string;
}

export interface ProductVariant {
  id: 'orange' | 'purple';
  code: string;
  name: string;
  thaiName: string;
  subtitle: string;
  tagline: string;
  category: string;
  accentColor: string;
  lightBg: string;
  borderColor: string;
  badgeColor: string;
  pillBg: string;
  spf: string;
  netWeight: string;
  texture: string;
  finish: string;
  suitableFor: string[];
  keyFeatures: string[];
  freeOf: string[];
  ingredients: Ingredient[];
  idealMoments: string[];
  image: string;
  tiktokUrl: string;
  lineUrl: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  subtext: string;
  options: {
    label: string;
    description: string;
    preference: 'orange' | 'purple' | 'both';
  }[];
}

export interface FaqItem {
  question: string;
  answer: string;
  category: string;
}
