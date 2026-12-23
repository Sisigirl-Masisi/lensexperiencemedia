'use client';

import React, { useState } from 'react';
import AppImage from '@/components/ui/AppImage';
import { Quote, Star } from 'lucide-react';

const memoryImages = [
  {
    id: 'mem-1',
    src: '/assets/images/Reezy.jpg',
    alt: 'Reezy behind the camera at a Lens Experience Media shoot, capturing a golden-hour portrait session',
  },
  {
    id: 'mem-2',
    src: '/assets/images/r2.jpg',
    alt: 'Reezy laughing with the team during a wedding photography assignment',
  },
  {
    id: 'mem-3',
    src: '/assets/images/r3.jpg',
    alt: 'Reezy reviewing shots on camera at a Snap Sunset Picnic event',
  },
  {
    id: 'mem-4',
    src: '/assets/images/r4.jpg',
    alt: 'Reezy in a candid moment with clients at a graduation photography session',
  },
];

export default function HonouringReezySection() {
  const [activeImage, setActiveImage] = useState<string | null>(null);

  return (
    <section className="section-padding bg-background relative overflow-hidden" id="honouring-reezy">
      {/* Subtle ambient */}
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-radial-gold opacity-20 pointer-events-none" />
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-10 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold/30 bg-gold/5 text-xs font-600 tracking-widest uppercase text-gold mb-5">
            <Star size={11} />
            A Celebration of Legacy
          </div>
          <h2 className="text-3xl xl:text-4xl font-800 text-foreground mb-5 leading-tight">
            Honouring{' '}
            <span className="text-gradient-gold">Reezy</span>
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Some people leave a mark so deep it becomes part of the foundation. Reezy was one of those people.
          </p>
        </div>

        {/* Main layout */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start mb-12">
          {/* Portrait */}
          <div className="lg:col-span-2">
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-gold/20">
              <AppImage
                src="/assets/images/REEZY1.jpg"
                alt="Portrait of Reezy, a valued creative contributor to Lens Experience Media"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <div className="absolute inset-0 image-overlay" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <p className="text-base font-700 text-foreground">Reezy</p>
                <p className="text-xs text-gold tracking-wide">Creative Contributor · Lens Experience Media</p>
              </div>
            </div>
          </div>

          {/* Tribute text + quote */}
          <div className="lg:col-span-3 flex flex-col justify-between gap-8">
            {/* Tribute */}
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground leading-relaxed">
                Reezy brought an energy to Lens Experience Media that is difficult to put into words — a
                rare combination of creative fire, genuine warmth, and an eye for beauty that elevated
                everything he touched. Whether behind the scenes or in front of the lens, his presence
                made every shoot feel alive.
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                His contribution to this brand was not just professional — it was personal. He helped
                shape the culture, the spirit, and the standard that Lens Experience Media carries
                forward today. The work he poured into this community lives on in every image we
                create, every event we host, and every client we serve.
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                We celebrate Reezy not with grief, but with gratitude — for the laughter, the
                creativity, the dedication, and the legacy he gifted us. His chapter in this story
                will never be forgotten.
              </p>
            </div>

            {/* Quote */}
            <div className="relative p-6 rounded-xl border border-gold/20 bg-card">
              <Quote size={32} className="text-gold/20 absolute top-4 left-4" />
              <blockquote className="relative z-10 pl-4">
                <p className="text-base font-600 text-foreground italic leading-relaxed mb-3">
                  &ldquo;Every frame is a feeling. Shoot with your heart, not just your hands.&rdquo;
                </p>
                <cite className="text-xs text-gold font-600 tracking-wide not-italic">
                  — Reezy
                </cite>
              </blockquote>
            </div>
          </div>
        </div>

        {/* Gallery of memories */}
        <div>
          <p className="text-xs font-600 tracking-widest uppercase text-gold mb-6">
            Gallery of Memories
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {memoryImages?.map((img) => (
              <button
                key={img?.id}
                onClick={() => setActiveImage(img?.id === activeImage ? null : img?.id)}
                className="relative aspect-square rounded-xl overflow-hidden border border-border group cursor-pointer"
                aria-label={`View memory: ${img?.alt}`}
              >
                <AppImage
                  src={img?.src}
                  alt={img?.alt}
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-300" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
