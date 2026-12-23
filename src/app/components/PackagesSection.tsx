'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Check, ArrowRight, Star } from 'lucide-react';

interface Package {
  id: string;
  name: string;
  tagline: string;
  price: string;
  priceNote: string;
  duration: string;
  images: string;
  featured: boolean;
  features: string[];
}

interface Category {
  id: string;
  label: string;
  addOns?: { label: string; price: string }[];
  packages: Package[];
}

const categories: Category[] = [
  {
    id: 'family',
    label: 'Birthdays · Family · Couples',
    addOns: [
      { label: 'Newspaper', price: 'R150' },
      { label: 'Extra member', price: 'R100' },
      { label: 'Outfit change', price: 'R50' },
      { label: 'Backdrop', price: 'R200' },
      { label: 'Make up', price: 'R750' },
    ],
    packages: [
      {
        id: 'fam-bronze',
        name: 'Bronze Package',
        tagline: 'Simple, stylish portraits',
        price: 'R1 250',
        priceNote: 'per session',
        duration: '1 hour',
        images: '20 edited images',
        featured: false,
        features: [
          '20 edited images',
          '1 hour session',
          '2 outfits (your own outfits)',
          'Your own make up',
          'Up to 2 members',
          'Posing guide',
          '1 backdrop (White / Pink / Brown)',
        ],
      },
      {
        id: 'fam-silver',
        name: 'Silver Package',
        tagline: 'More images, more backdrops',
        price: 'R2 200',
        priceNote: 'per session',
        duration: '1 hour',
        images: '30 edited images',
        featured: true,
        features: [
          '30 edited images',
          '1 hour session',
          '2 outfits (your own outfits)',
          'Make up for 1',
          'Up to 2 members',
          'Posing guide',
          '2 backdrops (White / Pink / Brown / Cream / Grey)',
        ],
      },
    ],
  },
  {
    id: 'maternity',
    label: 'Maternity',
    addOns: [
      { label: 'Newspaper', price: 'R150' },
      { label: 'Extra member', price: 'R100' },
      { label: 'Outfit change', price: 'R50' },
      { label: 'Backdrop', price: 'R200' },
      { label: 'Make up', price: 'R750' },
    ],
    packages: [
      {
        id: 'mat-standard',
        name: 'Standard Package',
        tagline: 'A quick, beautiful keepsake',
        price: 'R800',
        priceNote: 'per session',
        duration: '20 minutes',
        images: '10 edited images',
        featured: true,
        features: [
          '10 edited images',
          '20 minute session',
          'Your own outfit',
          '1 backdrop (White / Pink)',
          '1 member',
          'Online gallery delivery',
        ],
      },
      {
        id: 'mat-bronze',
        name: 'Bronze Package',
        tagline: 'Time for a few outfit changes',
        price: 'R1 250',
        priceNote: 'per session',
        duration: '1 hour',
        images: '20 edited images',
        featured: false,
        features: [
          '20 edited images',
          '1 hour session',
          'Up to 2 outfits (your own outfits)',
          'Up to 2 members',
          '2 backdrops (White / Brown / Cream / Pink)',
        ],
      },
      {
        id: 'mat-silver',
        name: 'Silver Package',
        tagline: 'Make up included',
        price: 'R2 200',
        priceNote: 'per session',
        duration: '1 hour',
        images: '30 edited images',
        featured: false,
        features: [
          '30 edited images',
          '1 hour session',
          'Up to 2 outfits (your own outfits)',
          'Make up for 1',
          'Up to 2 members',
          '2 backdrops (White / Brown / Cream / Pink)',
        ],
      },
      {
        id: 'mat-premium',
        name: 'Premium Package',
        tagline: 'The full maternity experience',
        price: 'R4 500',
        priceNote: 'per session',
        duration: '2 hours',
        images: '40 edited images',
        featured: false,
        features: [
          '40 edited images',
          '5 retouched images',
          '2 hour session',
          '30 second reel',
          '1 outfit provided',
          '2 outfits (your own outfits)',
          'Make up for him & her',
          'Up to 3 members',
          '2 backdrops',
          'Posing guide',
        ],
      },
    ],
  },
  {
    id: 'baby',
    label: 'Baby Shoot (Ages 1, 2 & 3)',
    packages: [
      {
        id: 'baby-plain',
        name: 'Plain Shoot',
        tagline: 'Sweet and simple',
        price: 'R1 250',
        priceNote: 'per session',
        duration: '1 hour',
        images: '20 edited images',
        featured: false,
        features: [
          '20 edited images',
          '1 hour session',
          '1 member (baby only)',
          '2 outfits (baby only)',
          'Backdrop',
          'Cake stand',
          'Age alphabets',
          'Extras: Outfit R50 · Member R100 · Kids car R300',
        ],
      },
      {
        id: 'baby-bronze',
        name: 'Bronze Package',
        tagline: 'Decor and milk bath included',
        price: 'R2 550',
        priceNote: 'per session',
        duration: '1 hour',
        images: '30 edited images',
        featured: true,
        features: [
          '30 edited images',
          '1 hour session',
          'Up to 2 members',
          '2 outfits for everyone',
          'Decor: mini balloons set, cake stand, milk bath, age alphabets, backdrop',
          'Extras: Outfit R50 · Member R100 · Kids car R300',
        ],
      },
      {
        id: 'baby-silver',
        name: 'Silver Package',
        tagline: 'The ultimate milestone shoot',
        price: 'R3 900',
        priceNote: 'per session',
        duration: '1 hour',
        images: '35 edited images',
        featured: false,
        features: [
          '35 edited images',
          '1 hour session',
          'Up to 3 members',
          '2 outfits for everyone',
          'Decor: full themed balloon set, cake stand, milk bath, age alphabets',
          'Kids car included',
          'Cake included',
          'Extras: Outfit R50 · Member R100',
        ],
      },
    ],
  },
  {
    id: 'matric',
    label: 'Matric Dance',
    packages: [
      {
        id: 'matric-classic',
        name: 'The Classic Experience',
        tagline: 'Simple yet elegant, for one matriculant',
        price: 'R1 800',
        priceNote: 'per session',
        duration: '1 hour coverage',
        images: '20 edited portraits',
        featured: false,
        features: [
          '1 hour coverage',
          'Photography only',
          '1 matriculant',
          'Creative posing & portrait style',
          '20 edited portraits (online gallery)',
        ],
      },
      {
        id: 'matric-essential',
        name: 'The Essential Experience',
        tagline: 'For one matriculant & family',
        price: 'R2 500',
        priceNote: 'per session',
        duration: '1 hour coverage',
        images: '30 edited portraits',
        featured: false,
        features: [
          '1 hour coverage',
          'Photography only',
          '1 matriculant + family',
          'Creative posing & portrait style',
          '30 edited portraits (online gallery)',
        ],
      },
      {
        id: 'matric-signature',
        name: 'The Signature Experience',
        tagline: 'Personality, confidence & style',
        price: 'R4 500',
        priceNote: 'per session',
        duration: '2 hours coverage',
        images: '30 edited portraits',
        featured: true,
        features: [
          '2 hours coverage',
          'Photography & videography',
          '1 matriculant',
          'Make up coverage',
          'Preparations + accessories',
          'Creative posing & portrait style',
          '30 edited portraits (online gallery)',
          '1 min video highlights (Reel)',
        ],
      },
      {
        id: 'matric-luxe',
        name: 'The Luxe Experience',
        tagline: 'Exclusive, extended & unforgettable',
        price: 'R5 600',
        priceNote: 'per session',
        duration: '4 hours coverage',
        images: 'Unlimited edited portraits',
        featured: false,
        features: [
          '4 hours coverage',
          'Photography & videography',
          '1 matriculant + partner',
          'Matriculant + family',
          'Make up coverage',
          'Preparations + accessories',
          'Creative posing & portrait style',
          'Venue entrance coverage',
          'Unlimited edited portraits (online gallery)',
          '1 min video highlights (Reel)',
          'Drone included',
        ],
      },
    ],
  },
];

// Tailwind needs full class names to be present in the source, so map them explicitly.
const gridCols: Record<number, string> = {
  2: 'grid-cols-1 sm:grid-cols-2 max-w-3xl mx-auto',
  3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto',
  4: 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-4',
};

export default function PackagesSection() {
  const [hovered, setHovered] = useState<string | null>(null);
  const [activeId, setActiveId] = useState<string>(categories[0].id);

  const active = categories.find((c) => c.id === activeId) ?? categories[0];

  return (
    <section className="section-padding bg-background" id="packages">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-600 tracking-widest uppercase text-gold mb-3">
            Investment
          </p>
          <h2 className="text-3xl xl:text-4xl font-800 text-foreground mb-4">
            Packages &amp;{' '}
            <span className="text-gradient-gold">Pricing</span>
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Transparent pricing with no hidden fees. Every package is crafted to deliver
            exceptional value and timeless imagery.
          </p>
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveId(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-600 tracking-wide transition-colors duration-200 border ${
                cat.id === activeId
                  ? 'bg-gold text-primary-foreground border-gold'
                  : 'border-gold/40 text-gold hover:bg-gold/10'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Cards */}
        <div className={`grid gap-5 ${gridCols[active.packages.length] ?? gridCols[4]}`}>
          {active.packages.map((pkg) => (
            <div
              key={pkg.id}
              onMouseEnter={() => setHovered(pkg.id)}
              onMouseLeave={() => setHovered(null)}
              className={`relative flex flex-col rounded-xl border transition-all duration-300 overflow-hidden ${
                pkg.featured
                  ? 'border-gold/50 bg-gradient-to-b from-gold/8 to-card shadow-[0_0_40px_rgba(201,168,76,0.15)]'
                  : 'border-border bg-card'
              } ${hovered === pkg.id && !pkg.featured ? 'border-gold/30 shadow-[0_8px_40px_rgba(201,168,76,0.08)]' : ''}`}
            >
              {pkg.featured && (
                <div className="flex items-center justify-center gap-1.5 py-2 bg-gold text-primary-foreground text-xs font-700 tracking-widest uppercase">
                  <Star size={10} fill="currentColor" />
                  Most Popular
                </div>
              )}

              <div className="p-6 flex flex-col flex-1">
                {/* Name & tagline */}
                <div className="mb-5">
                  <h3 className="text-base font-800 text-foreground mb-1">{pkg.name}</h3>
                  <p className="text-xs text-muted-foreground">{pkg.tagline}</p>
                </div>

                {/* Price */}
                <div className="mb-5 pb-5 border-b border-border">
                  <div className="flex items-end gap-1.5">
                    <span className="text-2xl font-800 text-foreground">{pkg.price}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">{pkg.priceNote}</p>
                  <div className="flex flex-wrap gap-3 mt-3">
                    <span className="text-xs text-muted-foreground">
                      <span className="text-gold font-600">Session:</span> {pkg.duration}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      <span className="text-gold font-600">Images:</span> {pkg.images}
                    </span>
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-2.5 flex-1 mb-6">
                  {pkg.features.map((feature, i) => (
                    <li key={`${pkg.id}-feat-${i}`} className="flex items-start gap-2.5">
                      <Check size={13} className="text-gold flex-shrink-0 mt-0.5" />
                      <span className="text-xs text-muted-foreground leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Link
                  href="/#contact"
                  className={`flex items-center justify-center gap-2 py-2.5 rounded text-sm font-600 tracking-wide transition-colors duration-200 group ${
                    pkg.featured
                      ? 'bg-gold text-primary-foreground hover:bg-gold-light'
                      : 'border border-gold/40 text-gold hover:bg-gold/10'
                  }`}
                >
                  Book This Package
                  <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform duration-200" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Add-ons */}
        {active.addOns && (
          <div className="max-w-3xl mx-auto mt-10 rounded-xl border border-border bg-card p-6">
            <h4 className="text-sm font-800 text-foreground mb-4 text-center">Add-ons</h4>
            <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3">
              {active.addOns.map((a) => (
                <li key={a.label} className="text-xs text-muted-foreground">
                  {a.label}: <span className="text-gold font-600">{a.price}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Custom note */}
        <p className="text-center text-xs text-muted-foreground mt-8">
          Need something custom?{' '}
          <Link href="/#contact" className="text-gold hover:text-gold-light transition-colors font-600">
            Get in touch
          </Link>{' '}
          and we&apos;ll build a package around your vision.
        </p>
      </div>
    </section>
  );
}
