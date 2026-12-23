'use client';

import React, { useState } from 'react';
import AppImage from '@/components/ui/AppImage';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 'test-001',
    name: 'Kgomotso',
    event: '2026',
    rating: 5,
    review:
      'Ohhh thank you so much Abuti waka 🤭🥹I love every single picture ❤️❤️ohhh what a wow I don’t even know what to say',
    avatar: '/assets/images/IMG-20260709-WA0024-1783604456241.jpg',
    avatarAlt: 'Nomvula Dlamini smiling in traditional Zulu wedding attire',
  },
  {
    id: 'test-002',
    name: 'Phemelo Sedumedi',
    event: '2026',
    rating: 5,
    review:
      'These images are really amazing Sechaba, words cannot describe how grateful we are for the excellent work done by you and your Team… 🦍 Thank you King 🙏🏾',
    avatar: '/assets/images/IMG-20260709-WA0024-1783604456241.jpg',
    avatarAlt: 'Thabo and Lerato Mokoena couple portrait on their wedding day',
  },
  {
    id: 'test-003',
    name: 'Sesethu Voyayi',
    event: '2026',
    rating: 5,
    review:
      'Hey , thank you so much 🤭🤭 Oh my Gaaaawd im so satisfied, these pictures are amazing Yho😍😍😍😍😍😍😍😍😍😍😍😍😍😍😍😍🥵🥵🥵🥵🥵🔥🔥🔥.',
    avatar: '/assets/images/IMG-20260709-WA0024-1783604456241.jpg',
    avatarAlt: 'Kelebogile Sithole in graduation cap and gown smiling proudly',
  },
  {
    id: 'test-004',
    name: 'Sipho & Ayanda Nkosi',
    event: '2026',
    rating: 5,
    review:
      'Our couples session was such a fun and natural experience. The photos look like they belong in a magazine. Lens Experience Media has a gift for capturing genuine love and connection. We have already booked our anniversary shoot!',
    avatar: '/assets/images/IMG-20260709-WA0024-1783604456241.jpg',
    avatarAlt: 'Sipho and Ayanda Nkosi laughing together in outdoor couple portrait',
  },
  {
    id: 'test-005',
    name: 'Zanele Khumalo',
    event: '30th Birthday Celebration, May 2026',
    rating: 5,
    review:
      'The birthday shoot was everything I dreamed of and more. The photographer brought incredible creative energy and the photos are magazine-worthy. My friends cannot stop complimenting them. Already planning my next session!',
    avatar: '/assets/images/IMG-20260709-WA0024-1783604456241.jpg',
    avatarAlt: 'Zanele Khumalo in elegant birthday outfit at outdoor venue',
  },
];

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () => setActiveIndex((i) => (i === 0 ? testimonials?.length - 1 : i - 1));
  const next = () => setActiveIndex((i) => (i === testimonials?.length - 1 ? 0 : i + 1));

  const active = testimonials?.[activeIndex];

  return (
    <section className="section-padding bg-background" id="testimonials">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-14">
          <p className="text-xs font-600 tracking-widest uppercase text-gold mb-3">
            Client Stories
          </p>
          <h2 className="text-3xl xl:text-4xl font-800 text-foreground">
            What Our Clients{' '}
            <span className="text-gradient-gold">Say</span>
          </h2>
        </div>

        <div className="max-w-3xl mx-auto">
          {/* Main Testimonial */}
          <div className="relative glass-panel rounded-2xl p-8 lg:p-12 mb-8">
            <Quote size={40} className="text-gold/20 absolute top-8 left-8" />

            <div className="relative z-10">
              {/* Stars */}
              <div className="flex items-center gap-1 mb-6">
                {Array.from({ length: active?.rating })?.map((_, i) => (
                  <Star key={`star-${active?.id}-${i}`} size={16} className="text-gold fill-gold" />
                ))}
              </div>

              <blockquote className="text-base lg:text-lg text-foreground leading-relaxed mb-8 font-300 italic">
                &ldquo;{active?.review}&rdquo;
              </blockquote>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-gold/30">
                  <AppImage
                    src={active?.avatar}
                    alt={active?.avatarAlt}
                    width={48}
                    height={48}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm font-700 text-foreground">{active?.name}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{active?.event}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {testimonials?.map((_, i) => (
                <button
                  key={`dot-${i}`}
                  onClick={() => setActiveIndex(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === activeIndex
                      ? 'w-6 h-2 bg-gold' :'w-2 h-2 bg-muted hover:bg-muted-foreground'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={prev}
                className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-gold/40 transition-all duration-200"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={next}
                className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-gold/40 transition-all duration-200"
                aria-label="Next testimonial"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Thumbnail Row */}
        <div className="flex items-center justify-center gap-4 mt-10">
          {testimonials?.map((t, i) => (
            <button
              key={`thumb-${t?.id}`}
              onClick={() => setActiveIndex(i)}
              className={`w-10 h-10 rounded-full overflow-hidden border-2 transition-all duration-200 ${
                i === activeIndex ? 'border-gold scale-110' : 'border-transparent opacity-50 hover:opacity-80'
              }`}
              aria-label={`Select ${t?.name}'s testimonial`}
            >
              <AppImage
                src={t?.avatar}
                alt={t?.avatarAlt}
                width={40}
                height={40}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}