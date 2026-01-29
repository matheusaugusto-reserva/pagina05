export interface Pillar {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  image: string;
}

export interface Bonus {
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  image: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface PricingTier {
  title: string;
  status: 'sold_out' | 'active' | 'future';
  price?: string;
  originalPrice?: string;
  features: string[];
  highlight?: boolean;
}