import React from 'react';
import PublicNav from '@/components/PublicNav';
import PublicFooter from '@/components/PublicFooter';
import AppImage from '@/components/ui/AppImage';
import Link from 'next/link';
import { Heart, Eye, Star, Camera, ArrowLeft } from 'lucide-react';

export const metadata = {
  title: 'About | Lens Experience Media',
  description: 'Meet the photographer behind Lens Experience Media — the story, mission, vision, and values driving every image we create.',
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <PublicNav />
      {/* Hero */}
      <section className="relative pt-32 pb-16 px-6 lg:px-10 overflow-hidden">
        <div className="absolute inset-0 bg-radial-gold opacity-20 pointer-events-none" />
        <div className="max-w-screen-2xl mx-auto relative z-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-gold transition-colors mb-8 group"
          >
            <ArrowLeft size={13} className="group-hover:-translate-x-1 transition-transform duration-200" />
            Back to Home
          </Link>
          <p className="text-xs font-600 tracking-widest uppercase text-gold mb-4">Our Story</p>
          <h1 className="text-display text-foreground mb-6 max-w-3xl leading-tight">
            The People &amp; Purpose Behind{' '}
            <span className="text-gradient-gold">Lens Experience Media</span>
          </h1>
          <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">
            Every great photograph begins long before the shutter clicks — it starts with trust, intention,
            and a genuine desire to see the person in front of the lens. That is the philosophy at the heart
            of everything we do.
          </p>
        </div>
      </section>
      {/* Meet the Photographer */}
      <section className="section-padding border-t border-border">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 xl:gap-20 items-center">
            {/* Portrait */}
            <div className="relative">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-border">
                <AppImage
                  src="/assets/images/about image.jpg"
                  alt="Professional portrait of the Lens Experience Media photographer in a studio setting, dressed in professional attire"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 image-overlay" />
              </div>
              <div className="absolute -bottom-5 -right-4 lg:-right-6 glass-panel rounded-xl px-5 py-4 border border-gold/20">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-gold flex items-center justify-center">
                    <Camera size={16} className="text-primary-foreground" />
                  </div>
                  <div>
                    <p className="text-xs font-700 text-foreground">Lens Experience Media</p>
                    <p className="text-xs text-muted-foreground">South Africa</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bio */}
            <div className="lg:pl-4">
              <p className="text-xs font-600 tracking-widest uppercase text-gold mb-4">
                Meet the Photographer
              </p>
              <h2 className="text-2xl xl:text-3xl font-800 text-foreground mb-6 leading-tight">
                Capturing Life&apos;s Most{' '}
                <span className="text-gradient-gold">Authentic Moments</span>
              </h2>

              <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
                <p>
                  With 9 years of industry experience, and officially registered for the past year, Lens
                  Experience Media has become a trusted visual media company, delivering exceptional
                  photography, videography and drone services across South Africa.
                </p>
                <p>
                  We specialise in capturing unforgettable moments, promoting brands and creating powerful
                  visual content that helps our clients tell their stories professionally and effectively.
                </p>
                <p>
                  Operating from our fully equipped studio in Klerksdorp, we offer both studio-based and
                  on-location services. We have worked with clients across multiple provinces, and we
                  continue to grow our reach throughout South Africa, with plans to take our work
                  worldwide.
                </p>
                <div className="mt-8 pt-6 border-t border-border grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <p className="text-xs font-600 tracking-widest uppercase text-gold mb-1">Head Photographer</p>
                  <p className="text-base font-700 text-foreground">Sechaba Mothopi</p>
                </div>
                <div>
                  <p className="text-xs font-600 tracking-widest uppercase text-gold mb-1">Studio Manager</p>
                  <p className="text-base font-700 text-foreground">Neo Tsehloo</p>
                </div>
              </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Mission, Vision, Values */}
      <section className="section-padding bg-card border-y border-border">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-10">
          <div className="text-center max-w-xl mx-auto mb-12">
            <p className="text-xs font-600 tracking-widest uppercase text-gold mb-3">What Drives Us</p>
            <h2 className="text-2xl xl:text-3xl font-800 text-foreground">
              Mission, Vision &amp;{' '}
              <span className="text-gradient-gold">Values</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Heart,
                title: 'Mission',
                text: 'To deliver exceptional photography, videography and drone services that preserve memories, elevate brands and exceed client expectations through creativity, innovation and professionalism.',
              },
              {
                icon: Eye,
                title: 'Vision',
                text: 'To become one of South Africa\s leading and most trusted photography and videography brands, recognised for creativity, professionalism and excellence, with a growing international presence.',
              },
              {
                icon: Star,
                title: 'Values',
                text: 'Creativity in every frame. Professionalism in every interaction. Excellence in every project. Innovation through new ideas and technology. Reliability built on trust and consistency. Passion for visual storytelling. Positive attitude and positive energy in everything we do.',
              },
            ]?.map((item) => (
              <div key={item?.title} className="p-7 rounded-xl border border-border bg-background">
                <div className="w-11 h-11 rounded-lg bg-gold/10 flex items-center justify-center mb-5">
                  <item.icon size={20} className="text-gold" />
                </div>
                <h3 className="text-base font-700 text-foreground mb-3">{item?.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item?.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Story */}
      <section className="section-padding">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-10">
          <div className="max-w-3xl mx-auto">
            <p className="text-xs font-600 tracking-widest uppercase text-gold mb-4">The Story</p>
            <h2 className="text-2xl xl:text-3xl font-800 text-foreground mb-8 leading-tight">
              How Lens Experience Media{' '}
              <span className="text-gradient-gold">Came to Be</span>
            </h2>

            <div className="space-y-5 text-sm text-muted-foreground leading-relaxed">
              <p>
                Lens Experience Media did not start as a business plan — it started as a passion. Long
                In 2017, what began with a photographer, a camera and a desire to capture meaningful
                moments gradually developed into something much bigger. The early days were humble, 
                photographing friends' events, learning the craft and building experience through
                 dedication and creativity.
              </p>
              <p>
                As time passed, opportunities grew, relationships developed and word spread.
                What started as a personal passion evolved into a professional brand. Today, 
                Lens Experience Media is more than a photography and videography company.
                It is a growing creative brand that embraces visual storytelling, community
                engagement and opportunities for creative expression.
              </p>
              <p>
               Through initiatives such as Snap Sunset Klerksdorp, we continue to create spaces 
               that bring people together, celebrate local talent, support businesses and encourage
               positive social experiences.
              </p>
              <p>
               Our journey has also been shaped by people who contributed to the growth and identity of the brand.
               We remember Reezy, whose creative spirit and contribution remain part of our story. Their legacy 
               continues to inspire the work we do and the passion we bring to every frame.
              </p>
              <p>
                The story is still being written. And we are honoured to write it alongside every
                client, collaborator, and community member who trusts us with their most important moments.

              </p>
                Our story is still being written, and we are proud to continue this journey alongside every client,
                collaborator and community member who has been part of it.
            </div>
          </div>
        </div>
      </section>
      {/* CTA */}
      <section className="section-padding bg-card border-t border-border">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-10 text-center">
          <h2 className="text-2xl xl:text-3xl font-800 text-foreground mb-4">
            Ready to Create Something{' '}
            <span className="text-gradient-gold">Beautiful?</span>
          </h2>
          <p className="text-sm text-muted-foreground mb-8 max-w-lg mx-auto leading-relaxed">
            Let&apos;s talk about your vision and create images that will last a lifetime.
          </p>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-gold text-primary-foreground text-sm font-600 rounded tracking-wide hover:bg-gold-light transition-colors duration-200 shadow-gold-sm"
          >
            Book a Session
          </Link>
        </div>
      </section>
      <PublicFooter />
    </main>
  );
}
