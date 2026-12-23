'use client';

import React from 'react';
import Link from 'next/link';
import { Heart, GraduationCap, User, Smile, Briefcase, Users, Calendar, ArrowRight } from 'lucide-react';

const services = [
  {
    id: 'svc-wedding',
    icon: Heart,
    title: 'Wedding Photography',
    description: 'Cinematic coverage of your entire wedding day — from getting ready to the last dance. Every emotion, every detail, preserved forever.',
    tags: ['Full Day', 'Second Shooter', 'Edited Gallery'],
  },
  {
    id: 'svc-grad',
    icon: GraduationCap,
    title: 'Graduation Photography',
    description: 'Celebrate your academic achievement with stunning portraits and candid moments that capture the pride and joy of your milestone.',
    tags: ['Campus Locations', 'Family Portraits', 'Same-Day Preview'],
  },
  {
    id: 'svc-portrait',
    icon: User,
    title: 'Portrait Sessions',
    description: 'Professional headshots, personal branding portraits, and creative individual sessions that capture your authentic personality.',
    tags: ['Studio & Outdoor', 'Wardrobe Styling', 'Quick Turnaround'],
  },
  {
    id: 'svc-lifestyle',
    icon: Smile,
    title: 'Lifestyle Photography',
    description: 'Natural, relaxed sessions that tell your story through authentic moments — perfect for couples, individuals, and content creators.',
    tags: ['Natural Light', 'Outdoor Locations', 'Editorial Style'],
  },
  {
    id: 'svc-corporate',
    icon: Briefcase,
    title: 'Corporate Photography',
    description: 'Professional team photos, event coverage, and branded content that elevates your business image and marketing materials.',
    tags: ['Team Headshots', 'Event Coverage', 'Brand Content'],
  },
  {
    id: 'svc-family',
    icon: Users,
    title: 'Family Portraits',
    description: 'Warm, genuine family sessions that capture the connection, laughter, and love that make your family uniquely yours.',
    tags: ['All Ages Welcome', 'Outdoor & Studio', 'Print Packages'],
  },
  {
    id: 'svc-event',
    icon: Calendar,
    title: 'Event Coverage',
    description: 'Comprehensive photography for birthdays, anniversaries, corporate events, and celebrations of all sizes.',
    tags: ['Birthdays', 'Anniversaries', 'Private Events'],
  },
];

export default function ServicesSection() {
  return (
    <section className="section-padding bg-card border-y border-border" id="services">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-600 tracking-widest uppercase text-gold mb-3">
            What We Offer
          </p>
          <h2 className="text-3xl xl:text-4xl font-800 text-foreground mb-4">
            Services Tailored to{' '}
            <span className="text-gradient-gold">Your Vision</span>
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            From intimate portraits to grand celebrations, we bring the same passion,
            artistry, and dedication to every shoot.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {services?.map((service) => (
            <div
              key={service?.id}
              className="group p-6 rounded-xl border border-border bg-background card-hover cursor-pointer"
            >
              <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors duration-200">
                <service.icon size={20} className="text-gold" />
              </div>
              <h3 className="text-sm font-700 text-foreground mb-3 leading-snug">
                {service?.title}
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed mb-4 line-clamp-3">
                {service?.description}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {service?.tags?.map((tag) => (
                  <span
                    key={`tag-${service?.id}-${tag}`}
                    className="px-2 py-0.5 rounded text-xs font-500 bg-muted text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}

          {/* CTA Card */}
          <div className="p-6 rounded-xl border border-gold/20 bg-primary/5 flex flex-col items-start justify-between">
            <div>
              <p className="text-xs font-600 tracking-widest uppercase text-gold mb-3">
                Custom Package
              </p>
              <h3 className="text-sm font-700 text-foreground mb-3">
                Not sure what you need?
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Let&apos;s talk about your vision and create a custom package that perfectly fits your occasion and budget.
              </p>
            </div>
            <Link
              href="/#contact"
              className="mt-6 inline-flex items-center gap-2 text-sm font-600 text-gold hover:text-gold-light transition-colors group"
            >
              Get a Custom Quote
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}