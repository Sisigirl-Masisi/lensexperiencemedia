'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Camera } from 'lucide-react';


const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Portfolio', href: '/portfolio' },
  //{ label: 'Snap Sunset', href: '/#snap-sunset' },
  { label: 'Services', href: '/#services' },
  { label: 'Packages', href: '/#packages' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/#contact' },
];

export default function PublicNav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-background/95 backdrop-blur-md border-b border-border shadow-card'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-10 flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-full bg-gradient-gold flex items-center justify-center shadow-gold-sm">
              <Camera size={18} className="text-primary-foreground" />
            </div>
            <span className="font-display font-700 text-base tracking-wide text-foreground group-hover:text-gold transition-colors duration-200">
              Lens Experience Media
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks?.map((link) => (
              <Link
                key={`nav-${link?.href}`}
                href={link?.href}
                className={`text-sm font-medium tracking-wide gold-underline transition-colors duration-200 ${
                  pathname === link?.href
                    ? 'text-gold active' :'text-muted-foreground hover:text-foreground'
                }`}
              >
                {link?.label}
              </Link>
            ))}
          </div>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-4">
            <Link
              href="/#contact"
              className="hidden lg:inline-flex items-center gap-2 px-5 py-2.5 bg-gold text-primary-foreground text-sm font-600 rounded tracking-wide hover:bg-gold-light transition-colors duration-200 shadow-gold-sm"
            >
              Book a Session
            </Link>
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </nav>
      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] flex">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative ml-auto w-72 h-full bg-card border-l border-border flex flex-col p-6 animate-fade-in">
            <div className="flex items-center justify-between mb-8">
              <span className="font-display font-700 text-sm text-gold tracking-widest uppercase">
                Menu
              </span>
              <button
                onClick={() => setMobileOpen(false)}
                className="p-1.5 text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>
            <div className="flex flex-col gap-1">
              {navLinks?.map((link) => (
                <Link
                  key={`mobile-nav-${link?.href}`}
                  href={link?.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-4 py-3 rounded text-sm font-500 transition-colors duration-200 ${
                    pathname === link?.href
                      ? 'bg-primary/10 text-gold' :'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                  }`}
                >
                  {link?.label}
                </Link>
              ))}
            </div>
            <div className="mt-auto pt-6 border-t border-border">
              <Link
                href="/#contact"
                onClick={() => setMobileOpen(false)}
                className="block w-full text-center px-5 py-3 bg-gold text-primary-foreground text-sm font-600 rounded tracking-wide hover:bg-gold-light transition-colors"
              >
                Book a Session
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}