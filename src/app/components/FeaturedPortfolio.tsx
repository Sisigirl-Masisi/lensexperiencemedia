'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import { ArrowRight, ZoomIn } from 'lucide-react';

const featuredImages = [
  {
    id: 'feat-001',
    src: '/assets/images/Wedding/_D6A0837.jpg',
    alt: 'Bride in white gown standing in golden afternoon light at a South African estate',
    category: 'Weddings',
    title: 'Golden Hour Ceremony',
    span: 'col-span-1 row-span-2',
  },
  {
    id: 'feat-002',
    src: '/assets/images/Graduation/0N0A2007.jpg',
    alt: 'Graduate in cap and gown smiling with family in lush garden setting',
    category: 'Graduations',
    title: 'Celebration of Achievement',
    span: 'col-span-1 row-span-1',
  },
  {
    id: 'feat-003',
    src: '/assets/images/Birthday celebrations/_ENS2210.jpg',
    alt: 'Couple sharing intimate moment during outdoor lifestyle portrait session',
    category: 'Birthday',
    title: 'Celebration of Another Year',
    span: 'col-span-1 row-span-1',
  },
  {
    id: 'feat-004',
    src: '/assets/images/MATERNITY/_D6A1214.jpg',
    alt: 'Expectant mother in a flowing gown cradling her baby bump during a maternity photoshoot',
    category: 'Maternity',
    title: 'Bump & Bloom',
    span: 'col-span-1 row-span-1',
  },
  {
    id: 'feat-005',
    src: '/assets/images/Lifestyles/_ENS4086.jpg',
    alt: 'Man sitting outdoors reading a newspaper in relaxed natural light during a lifestyle photoshoot',
    category: 'Lifestyle',
    title: 'Quiet Moments',
    span: 'col-span-1 row-span-1',
  },
  {
    id: 'feat-006',
    src: '/assets/images/STUDIO SESSIONS/_ENS9988.jpg',
    alt: 'Creative fashion shoot with bold editorial styling against urban backdrop',
    category: 'Creative',
    title: 'Editorial Vibes',
    span: 'col-span-1 row-span-1',
  },
];

export default function FeaturedPortfolio() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section className="section-padding bg-background" id="portfolio">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-600 tracking-widest uppercase text-gold mb-3">
              Featured Work
            </p>
            <h2 className="text-3xl xl:text-4xl font-800 text-foreground leading-tight">
              Stories Worth
              <br />
              <span className="text-gradient-gold">Remembering</span>
            </h2>
          </div>
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-sm font-600 text-gold hover:text-gold-light transition-colors group"
          >
            View Full Portfolio
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-4">
          {featuredImages?.map((img) => (
            <div
              key={img?.id}
              className={`relative overflow-hidden rounded-lg cursor-pointer group ${img?.span}`}
              style={{ aspectRatio: img?.span?.includes('row-span-2') ? '3/4' : '4/3' }}
              onMouseEnter={() => setHoveredId(img?.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <AppImage
                src={img?.src}
                alt={img?.alt}
                fill
                className={`object-cover transition-transform duration-700 ${
                  hoveredId === img?.id ? 'scale-110' : 'scale-100'
                }`}
                sizes="(max-width: 768px) 50vw, 33vw"
              />

              {/* Overlay */}
              <div
                className={`absolute inset-0 image-overlay transition-opacity duration-400 ${
                  hoveredId === img?.id ? 'opacity-100' : 'opacity-60'
                }`}
              />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-4 lg:p-5">
                <div
                  className={`transition-all duration-400 ${
                    hoveredId === img?.id ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-80'
                  }`}
                >
                  <span className="inline-block px-2 py-0.5 bg-gold/20 border border-gold/30 text-gold text-xs font-500 rounded mb-2">
                    {img?.category}
                  </span>
                  <h3 className="text-sm lg:text-base font-600 text-foreground leading-snug">
                    {img?.title}
                  </h3>
                </div>
              </div>

              {/* Zoom Icon */}
              <div
                className={`absolute top-3 right-3 w-8 h-8 rounded-full glass-panel flex items-center justify-center transition-all duration-300 ${
                  hoveredId === img?.id ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
                }`}
              >
                <ZoomIn size={14} className="text-gold" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}