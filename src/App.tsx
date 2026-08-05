import React, { useState } from 'react';
import { TopUrgencyBanner } from './components/TopUrgencyBanner';
import { Header } from './components/Header';
import { HeroVSL } from './components/HeroVSL';
import { SocialProofPopups } from './components/SocialProofPopups';
import { MethodPillars } from './components/MethodPillars';
import { CurriculumModules } from './components/CurriculumModules';
import { MentorSection } from './components/MentorSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { PricingSection } from './components/PricingSection';
import { GuaranteeSection } from './components/GuaranteeSection';
import { FAQSection } from './components/FAQSection';
import { CheckoutModal } from './components/CheckoutModal';
import { WhatsAppWidget } from './components/WhatsAppWidget';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedPlanForCheckout, setSelectedPlanForCheckout] = useState<'curso' | 'mentoria_vip' | null>(null);

  const handleOpenCheckout = (planId: 'curso' | 'mentoria_vip') => {
    setSelectedPlanForCheckout(planId);
  };

  const handleCloseCheckout = () => {
    setSelectedPlanForCheckout(null);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white font-sans selection:bg-[#FACC15] selection:text-black antialiased">
      
      {/* 1. Top Urgency Ticker Banner */}
      <TopUrgencyBanner onSelectPlan={handleOpenCheckout} />

      {/* 2. Glassmorphism Navigation Header */}
      <Header onSelectPlan={handleOpenCheckout} />

      {/* 3. Hero VSL Section */}
      <HeroVSL onSelectPlan={handleOpenCheckout} />

      {/* 4. Live Social Proof Purchase Notifications */}
      <SocialProofPopups />

      {/* 5. Method Pillars (Why Old Way Ruiu & The New 4 Pillars) */}
      <MethodPillars />

      {/* 6. Course & Mentorship Curriculum Modules Accordion */}
      <CurriculumModules />

      {/* 7. Meet the Mentors Section */}
      <MentorSection />

      {/* 8. Real Verified Testimonials (Text + Audio Messages) */}
      <TestimonialsSection />

      {/* 9. Pricing Tiers & Interactive ROI Calculator */}
      <PricingSection onSelectPlan={handleOpenCheckout} />

      {/* 10. 7-Day Money Back Guarantee Seal */}
      <GuaranteeSection />

      {/* 11. FAQ Section */}
      <FAQSection />

      {/* 12. Pre-Sales Support WhatsApp Widget */}
      <WhatsAppWidget />

      {/* 13. Footer */}
      <Footer />

      {/* 14. Interactive Checkout Modal / Drawer */}
      <CheckoutModal 
        planId={selectedPlanForCheckout} 
        onClose={handleCloseCheckout} 
      />

    </div>
  );
}
