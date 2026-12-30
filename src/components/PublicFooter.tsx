import React from 'react';
import Link from 'next/link';
import { Camera, Mail, Phone, MapPin, Heart } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
    </svg>
  );
}

function FacebookIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  );
}

function YoutubeIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
      <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor" stroke="none"/>
    </svg>
  );
}

export default function PublicFooter() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 rounded-full bg-gradient-gold flex items-center justify-center">
                <Camera size={18} className="text-primary-foreground" />
              </div>
              <span className="font-display font-700 text-sm tracking-wide">
                Lens Experience Media
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              Capturing life&apos;s most precious moments through cinematic storytelling and authentic photography.
            </p>
            <div className="flex items-center gap-3">
              {[
                { SocialIcon: InstagramIcon, label: 'Instagram' },
                { SocialIcon: FacebookIcon, label: 'Facebook' },
                { SocialIcon: YoutubeIcon, label: 'YouTube' },
              ]?.map(({ SocialIcon, label }) => {
                const Icon = SocialIcon;
                return (
                  <a
                    key={`footer-social-${label}`}
                    href="#"
                    aria-label={label}
                    className="w-9 h-9 rounded border border-border flex items-center justify-center text-muted-foreground hover:text-gold hover:border-gold/40 transition-all duration-200"
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-600 tracking-widest uppercase text-gold mb-5">
              Navigate
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'Home', href: '/' },
                { label: 'Portfolio', href: '/portfolio' },
                { label: 'Services', href: '/#services' },
                { label: 'Packages', href: '/#packages' },
                { label: 'Testimonials', href: '/#testimonials' },
                { label: 'Contact', href: '/#contact' },
              ]?.map((link) => (
                <li key={`footer-link-${link?.href}`}>
                  <Link
                    href={link?.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
                  >
                    {link?.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs font-600 tracking-widest uppercase text-gold mb-5">
              Services
            </h4>
            <ul className="space-y-3">
              {[
                'Wedding Photography',
                'Graduation Photography',
                'Portrait Sessions',
                'Lifestyle Photography',
                'Corporate Photography',
                'Family Portraits',
                'Event Coverage',
              ]?.map((service) => (
                <li key={`footer-service-${service}`}>
                  <span className="text-sm text-muted-foreground">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-600 tracking-widest uppercase text-gold mb-5">
              Get in Touch
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone size={15} className="text-gold mt-0.5 shrink-0" />
                <span className="text-sm text-muted-foreground">+27 84 842 0189</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={15} className="text-gold mt-0.5 shrink-0" />
                <span className="text-sm text-muted-foreground">info@lensexperiencemedia.co.za</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={15} className="text-gold mt-0.5 shrink-0" />
                <span className="text-sm text-muted-foreground">
                  Klerksdorp, North West<br />South Africa
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © 2026 Lens Experience Media. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground flex items-center gap-1.5">
  Crafted by{" "}
  <a
    href="https://uddhavaelevate.co.za"
    target="_blank"
    rel="noopener noreferrer"
    className="underline underline-offset-2 hover:text-foreground transition-colors"
  >
    Uddhava Elevate
  </a>{" "}
  <Heart size={11} className="text-gold fill-gold" /> in South Africa
</p>
        </div>
      </div>
    </footer>
  );
}