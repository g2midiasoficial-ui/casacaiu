export interface ModuleLesson {
  id: string;
  title: string;
  duration: string;
  type: 'video' | 'template' | 'live' | 'pdf';
  isBonus?: boolean;
}

export interface CourseModule {
  id: number;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  lessonsCount: number;
  duration: string;
  badge?: string;
  lessons: ModuleLesson[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  avatar: string;
  rating: number;
  resultText: string;
  resultBadge: string;
  quote: string;
  category: 'afiliados' | 'e-commerce' | 'infoprodutos' | 'servicos' | 'dropshipping';
  hasAudio?: boolean;
  audioDuration?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'geral' | 'mentoria' | 'pagamento' | 'garantia';
}

export interface PlanOption {
  id: 'curso' | 'mentoria_vip';
  title: string;
  badge?: string;
  popular?: boolean;
  originalPrice: number;
  currentPrice: number;
  installments: {
    count: number;
    value: number;
  };
  description: string;
  features: {
    text: string;
    included: boolean;
    highlight?: boolean;
  }[];
  ctaText: string;
}

export interface RecentSale {
  id: string;
  name: string;
  city: string;
  state: string;
  planName: string;
  timeAgo: string;
  avatar: string;
}
