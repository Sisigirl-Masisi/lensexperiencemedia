import React from 'react';
import PublicNav from '@/components/PublicNav';
import PublicFooter from '@/components/PublicFooter';
import HeroSection from './components/HeroSection';
import StatsSection from './components/StatsSection';
import FeaturedPortfolio from './components/FeaturedPortfolio';
//import SnapSunsetSection from './components/SnapSunsetSection';
import ServicesSection from './components/ServicesSection';
import PackagesSection from './components/PackagesSection';
import AboutSection from './components/AboutSection';
import HonouringReezySection from './components/HonouringReezySection';
import TestimonialsSection from './components/TestimonialsSection';
import CollaborationsSection from './components/CollaborationsSection';
import ContactSection from './components/ContactSection';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <PublicNav />
      <HeroSection />
      <StatsSection />
      <FeaturedPortfolio />
      <ServicesSection />
      <PackagesSection />
      <AboutSection />
      <HonouringReezySection />
      <TestimonialsSection />
      <CollaborationsSection />
      <ContactSection />
      <PublicFooter />
    </main>
  );
}