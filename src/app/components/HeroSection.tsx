'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import { ChevronDown, Play } from 'lucide-react';

export default function HeroSection() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <AppImage
          src="/assets/images/IMG-20260709-WA0024-1783604456241.jpg"
          alt="Bride in elegant white gown standing in golden afternoon light at a South African estate wedding venue"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 hero-gradient" />
        <div className="absolute inset-0 bg-radial-gold opacity-40" />
      </div>

      {/* Content */}
      <div
        className="relative z-10 text-center px-6 max-w-4xl mx-auto"
        style={{ opacity: loaded ? 1 : 0, transition: 'opacity 1s ease' }}
      >
        <div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel text-xs font-500 tracking-widest uppercase text-gold mb-8"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(16px)',
            transition: 'opacity 0.8s ease 0.2s, transform 0.8s ease 0.2s',
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
          Premium Photography Studio — South Africa
        </div>

        <h1
          className="text-display text-foreground mb-6"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(24px)',
            transition: 'opacity 0.8s ease 0.4s, transform 0.8s ease 0.4s',
          }}
        >
          Every Frame Tells{' '}
          <span className="text-gradient-gold">Your Story</span>
        </h1>

        <p
          className="text-hero-sub text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(24px)',
            transition: 'opacity 0.8s ease 0.6s, transform 0.8s ease 0.6s',
          }}
        >
          Cinematic wedding, graduation, portrait, and lifestyle photography that captures
          the authentic emotion and beauty of life&apos;s most meaningful moments.
        </p>

        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(24px)',
            transition: 'opacity 0.8s ease 0.8s, transform 0.8s ease 0.8s',
          }}
        >
          <Link
            href="/#contact"
            className="px-8 py-3.5 bg-gold text-primary-foreground font-600 text-sm tracking-wide rounded hover:bg-gold-light transition-all duration-200 shadow-gold-md hover:shadow-gold-lg hover:scale-[1.02] active:scale-[0.98]"
          >
            Book Your Session
          </Link>
          <Link
            href="/portfolio"
            className="flex items-center gap-2.5 px-8 py-3.5 glass-panel text-foreground font-500 text-sm tracking-wide rounded hover:border-gold/40 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            <Play size={14} className="text-gold fill-gold" />
            View Portfolio
          </Link>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
        <span className="text-xs text-muted-foreground tracking-widest uppercase font-500">
          Scroll
        </span>
        <ChevronDown size={16} className="text-gold animate-bounce" />
      </div>

      {/* Side decorative text */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 z-10 hidden xl:flex flex-col items-center gap-3">
        <span
          className="text-muted-foreground/40 text-xs tracking-widest uppercase font-500"
          style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
        >
          Lens Experience Media
        </span>
        <div className="w-px h-16 bg-gradient-to-b from-transparent via-gold/30 to-transparent" />
      </div>
    </section>
  );
}