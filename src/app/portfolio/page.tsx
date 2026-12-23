import React from 'react';
import PublicNav from '@/components/PublicNav';
import PublicFooter from '@/components/PublicFooter';
import PortfolioGallery from './components/PortfolioGallery';

export default function PortfolioPage() {
  return (
    <main className="min-h-screen bg-background">
      <PublicNav />
      <PortfolioGallery />
      <PublicFooter />
    </main>
  );
}