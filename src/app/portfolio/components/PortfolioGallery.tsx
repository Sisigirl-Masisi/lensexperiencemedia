'use client';

import React, { useState, useCallback } from 'react';
import AppImage from '@/components/ui/AppImage';
import PortfolioLightbox from './PortfolioLightbox';
import { ZoomIn, ImageOff } from 'lucide-react';

const categories = [
  { id: 'cat-all', label: 'All Work', value: 'all' },
  { id: 'cat-weddings', label: 'Weddings', value: 'Weddings' },
  { id: 'cat-traditional', label: 'Traditional', value: 'Traditional' },
  { id: 'cat-graduations', label: 'Graduations', value: 'Graduations' },
  { id: 'cat-birthdays', label: 'Birthdays', value: 'Birthdays' },
  { id: 'cat-couples', label: 'Couples', value: 'Couples' },
  { id: 'cat-lifestyle', label: 'Lifestyle', value: 'Lifestyle' },
  { id: 'cat-family', label: 'Family', value: 'Family' },
  { id: 'cat-corporate', label: 'Corporate', value: 'Corporate' },
  { id: 'cat-events', label: 'Events', value: 'Events' },
  { id: 'cat-creative', label: 'Creative', value: 'Creative' },
];

const IMG = '/assets/images/IMG-20260709-WA0024-1783604456241.jpg';

const portfolioImages = [
  { id: 'port-001', src: IMG, alt: 'Bride in white gown in golden afternoon light at estate wedding', category: 'Weddings', title: 'Golden Hour Vows', aspectRatio: 'tall' },
  { id: 'port-002', src: IMG, alt: 'Zulu traditional wedding ceremony with vibrant beadwork and attire', category: 'Traditional', title: 'Umabo Ceremony', aspectRatio: 'wide' },
  { id: 'port-003', src: IMG, alt: 'Graduate in cap and gown smiling with family in garden', category: 'Graduations', title: 'The Big Day', aspectRatio: 'square' },
  { id: 'port-004', src: IMG, alt: 'Couple laughing together during outdoor sunset session', category: 'Couples', title: 'Stolen Laughter', aspectRatio: 'tall' },
  { id: 'port-005', src: IMG, alt: 'Birthday girl in elegant dress surrounded by golden balloons', category: 'Birthdays', title: 'Golden Celebration', aspectRatio: 'square' },
  { id: 'port-006', src: IMG, alt: 'Family of five in matching outfits in autumn park setting', category: 'Family', title: 'Our Tribe', aspectRatio: 'wide' },
  { id: 'port-007', src: IMG, alt: 'Corporate team professional headshots in modern office', category: 'Corporate', title: 'Executive Portraits', aspectRatio: 'square' },
  { id: 'port-008', src: IMG, alt: 'Lifestyle portrait of woman in flowing dress in wheat field', category: 'Lifestyle', title: 'Free Spirit', aspectRatio: 'tall' },
  { id: 'port-009', src: IMG, alt: 'Wedding reception first dance under fairy light canopy', category: 'Weddings', title: 'First Dance', aspectRatio: 'wide' },
  { id: 'port-010', src: IMG, alt: 'Creative editorial fashion shoot with bold styling and urban backdrop', category: 'Creative', title: 'Editorial Mood', aspectRatio: 'tall' },
  { id: 'port-011', src: IMG, alt: 'Traditional umembeso ceremony with family exchanging gifts', category: 'Traditional', title: 'Umembeso Gifts', aspectRatio: 'square' },
  { id: 'port-012', src: IMG, alt: 'Graduate throwing cap in the air celebrating achievement', category: 'Graduations', title: 'Cap in the Air', aspectRatio: 'square' },
  { id: 'port-013', src: IMG, alt: 'Corporate event photography at conference with keynote speaker', category: 'Events', title: 'Leadership Summit', aspectRatio: 'wide' },
  { id: 'port-014', src: IMG, alt: 'Couple holding hands walking along beach at sunset', category: 'Couples', title: 'Shoreline Walk', aspectRatio: 'wide' },
  { id: 'port-015', src: IMG, alt: 'Family portrait in front of decorated Christmas tree at home', category: 'Family', title: 'Holiday Warmth', aspectRatio: 'square' },
  { id: 'port-016', src: IMG, alt: 'Bridal party in matching robes laughing during morning preparation', category: 'Weddings', title: 'Getting Ready', aspectRatio: 'tall' },
  { id: 'port-017', src: IMG, alt: 'Lifestyle fitness session in modern gym with natural light', category: 'Lifestyle', title: 'Strength & Grace', aspectRatio: 'square' },
  { id: 'port-018', src: IMG, alt: 'Birthday party event photography with colorful decorations', category: 'Birthdays', title: 'Party Vibes', aspectRatio: 'wide' },
  { id: 'port-019', src: IMG, alt: 'Creative conceptual shoot with dramatic lighting and smoke effects', category: 'Creative', title: 'Dramatic Vision', aspectRatio: 'square' },
  { id: 'port-020', src: IMG, alt: 'Corporate product photography on minimalist white background', category: 'Corporate', title: 'Brand Identity', aspectRatio: 'square' },
  { id: 'port-021', src: IMG, alt: 'Traditional Xhosa initiation celebration with family gathering', category: 'Traditional', title: 'Coming of Age', aspectRatio: 'tall' },
  { id: 'port-022', src: IMG, alt: 'Wedding couple kissing under archway of white roses', category: 'Weddings', title: 'Eternal Promise', aspectRatio: 'square' },
];

const aspectClasses: Record<string, string> = {
  tall: 'aspect-[3/4]',
  wide: 'aspect-[4/3]',
  square: 'aspect-square',
};

export default function PortfolioGallery() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const filtered = activeCategory === 'all'
    ? portfolioImages
    : portfolioImages.filter((img) => img.category === activeCategory);

  const openLightbox = useCallback((index: number) => setLightboxIndex(index), []);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const goNext = useCallback(() => {
    setLightboxIndex((i) => (i !== null ? (i + 1) % filtered.length : null));
  }, [filtered.length]);
  const goPrev = useCallback(() => {
    setLightboxIndex((i) => (i !== null ? (i - 1 + filtered.length) % filtered.length : null));
  }, [filtered.length]);

  return (
    <>
      {/* Hero */}
      <div className="relative pt-32 pb-16 px-6 lg:px-10 bg-background overflow-hidden">
        <div className="absolute inset-0 bg-radial-gold opacity-30" />
        <div className="relative max-w-screen-2xl mx-auto">
          <p className="text-xs font-600 tracking-widest uppercase text-gold mb-4">
            Our Work
          </p>
          <h1 className="text-4xl xl:text-5xl font-800 text-foreground leading-tight mb-4">
            The Portfolio
          </h1>
          <p className="text-sm text-muted-foreground max-w-xl leading-relaxed">
            A curated collection of our finest work across weddings, graduations, portraits, and life&apos;s most meaningful celebrations.
          </p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="sticky top-16 lg:top-20 z-30 bg-background/95 backdrop-blur-md border-b border-border">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-10">
          <div className="flex items-center gap-1 overflow-x-auto py-4 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.value)}
                className={`shrink-0 px-4 py-2 rounded-full text-xs font-600 tracking-wide transition-all duration-200 ${
                  activeCategory === cat.value
                    ? 'bg-gold text-primary-foreground shadow-gold-sm'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Gallery */}
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-10 py-10">
        {/* Count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-xs text-muted-foreground">
            Showing{' '}
            <span className="text-foreground font-600">{filtered.length}</span>{' '}
            {filtered.length === 1 ? 'photo' : 'photos'}
            {activeCategory !== 'all' && (
              <span className="text-gold"> — {activeCategory}</span>
            )}
          </p>
        </div>

        {/* Empty State */}
        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center mb-4">
              <ImageOff size={24} className="text-muted-foreground" />
            </div>
            <h3 className="text-base font-600 text-foreground mb-2">
              No {activeCategory} photos yet
            </h3>
            <p className="text-sm text-muted-foreground max-w-xs">
              This gallery category is being curated. Check back soon or explore another category.
            </p>
            <button
              onClick={() => setActiveCategory('all')}
              className="mt-6 px-5 py-2.5 bg-gold text-primary-foreground text-xs font-600 rounded tracking-wide hover:bg-gold-light transition-colors"
            >
              View All Photos
            </button>
          </div>
        )}

        {/* Masonry Grid */}
        {filtered.length > 0 && (
          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-3 space-y-0">
            {filtered.map((img, index) => (
              <div
                key={img.id}
                className="break-inside-avoid mb-3 relative group overflow-hidden rounded-lg cursor-pointer"
                onClick={() => openLightbox(index)}
                onMouseEnter={() => setHoveredId(img.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                <div className={`relative w-full ${aspectClasses[img.aspectRatio] ?? 'aspect-square'}`}>
                  <AppImage
                    src={img.src}
                    alt={img.alt}
                    fill
                    className={`object-cover transition-transform duration-700 ${
                      hoveredId === img.id ? 'scale-110' : 'scale-100'
                    }`}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />

                  {/* Hover Overlay */}
                  <div
                    className={`absolute inset-0 image-overlay transition-opacity duration-400 ${
                      hoveredId === img.id ? 'opacity-100' : 'opacity-0'
                    }`}
                  />

                  {/* Info */}
                  <div
                    className={`absolute inset-0 flex flex-col justify-end p-4 transition-all duration-400 ${
                      hoveredId === img.id ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    <span className="inline-block w-fit px-2 py-0.5 bg-gold/20 border border-gold/30 text-gold text-xs font-500 rounded mb-1.5">
                      {img.category}
                    </span>
                    <h3 className="text-sm font-600 text-foreground leading-snug">
                      {img.title}
                    </h3>
                  </div>

                  {/* Zoom */}
                  <div
                    className={`absolute top-3 right-3 w-8 h-8 rounded-full glass-panel flex items-center justify-center transition-all duration-300 ${
                      hoveredId === img.id ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
                    }`}
                  >
                    <ZoomIn size={13} className="text-gold" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <PortfolioLightbox
          images={filtered}
          currentIndex={lightboxIndex}
          onClose={closeLightbox}
          onNext={goNext}
          onPrev={goPrev}
        />
      )}
    </>
  );
}