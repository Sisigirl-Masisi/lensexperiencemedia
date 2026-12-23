'use client';

import React from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import { ArrowRight, Camera, Heart, Eye, Star } from 'lucide-react';

export default function AboutSection() {
  return (
    <section className="section-padding bg-card border-y border-border" id="about">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20 items-center">
          {/* Portrait */}
          <div className="relative">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-border">
              <AppImage
                src="/assets/images/about.jpg"
                alt="Professional portrait of the Lens Experience Media photographer in a studio setting"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 image-overlay" />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-5 -right-4 lg:-right-6 glass-panel rounded-xl px-5 py-4 border border-gold/20">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-gold flex items-center justify-center">
                  <Camera size={16} className="text-primary-foreground" />
                </div>
                <div>
                  <p className="text-xs font-700 text-foreground">Lens Experience Media</p>
                  <p className="text-xs text-muted-foreground">Est. South Africa</p>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="lg:pl-4">
            <p className="text-xs font-600 tracking-widest uppercase text-gold mb-4">
              Meet the Photographer
            </p>
            <h2 className="text-3xl xl:text-4xl font-800 text-foreground mb-6 leading-tight">
              The Story Behind{' '}
              <span className="text-gradient-gold">the Lens</span>
            </h2>

            {/* Biography */}
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              With 9 years of industry experience, and officially registered for the past year, Lens
              Experience Media has become a trusted visual media company, delivering exceptional
              photography, videography and drone services across South Africa.
            </p>
            <p>
              We specialise in capturing unforgettable moments, promoting brands and creating powerful
              visual content that helps our clients tell their stories professionally and effectively.
            </p>

            {/* Mission / Vision / Values */}
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3 p-4 rounded-lg bg-background border border-border">
                <div className="w-8 h-8 rounded-md bg-gold/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Heart size={14} className="text-gold" />
                </div>
                <div>
                  <p className="text-xs font-700 text-foreground mb-1">Mission</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    To provide exceptional photography, videography, and drone services that preserve memories, elevate brands, and exceed client expectations through creativity, innovation, and professionalism.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-lg bg-background border border-border">
                <div className="w-8 h-8 rounded-md bg-gold/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Eye size={14} className="text-gold" />
                </div>
                <div>
                  <p className="text-xs font-700 text-foreground mb-1">Vision</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    To become one of South Africa&apos;s leading and most trusted photography and videography brands, recognised for creativity, professionalism, and excellence.
                    </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-lg bg-background border border-border">
                <div className="w-8 h-8 rounded-md bg-gold/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Star size={14} className="text-gold" />
                </div>
                <div>
                  <p className="text-xs font-700 text-foreground mb-1">Values</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    We maintain a positive attitude and bring positive energy to every project, creating an uplifting experience for our clients.
                  </p>
                </div>
              </div>
            </div>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-6 py-3 border border-gold/40 text-gold text-sm font-600 rounded tracking-wide hover:bg-gold/10 transition-colors duration-200 group"
            >
              Read the Full Story
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
