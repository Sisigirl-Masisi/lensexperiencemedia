'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { Mail, Phone, MessageCircle, MapPin, Send, Loader2 } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


type FormData = {
  name: string;
  email: string;
  phone: string;
  eventType: string;
  preferredDate: string;
  message: string;
};

const eventTypes = [
  'Wedding Photography',
  'Traditional Wedding',
  'Graduation Photography',
  'Birthday Photography',
  'Couples Session',
  'Lifestyle Session',
  'Family Portraits',
  'Corporate Photography',
  'Event Coverage',
  'Creative Shoot',
  'Other',
];

export default function ContactSection() {
  const [loading, setLoading] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      const res = await fetch('/api/booking-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) {
        throw new Error(json.error || 'Something went wrong. Please try again.');
      }
      reset();
      toast.success("Booking request sent! We'll be in touch within 24 hours.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section-padding bg-background" id="contact">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20">
          {/* Left: Info */}
          <div>
            <p className="text-xs font-600 tracking-widest uppercase text-gold mb-3">
              Let&apos;s Connect
            </p>
            <h2 className="text-3xl xl:text-4xl font-800 text-foreground mb-5 leading-tight">
              Ready to Create{' '}
              <span className="text-gradient-gold">Something Beautiful?</span>
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed mb-10">
              Whether you&apos;re planning a wedding, celebrating a milestone, or simply want to capture a moment — we&apos;d love to hear your story. Send us a message and we&apos;ll get back to you within 24 hours.
            </p>

            <div className="space-y-6">
              {[
                { icon: Phone, label: 'Call or WhatsApp', value: '+27 84 842 0189', href: 'tel:+27848420189' },
                { icon: MessageCircle, label: 'WhatsApp', value: 'Chat with us directly', href: 'https://wa.me/27848420189' },
                { icon: Mail, label: 'Email', value: 'info@lensexperiencemedia.co.za ', href: 'mailto:info@lensexperiencemedia.co.za' },
                { icon: MapPin, label: 'Based in', value: 'Klerksdorp SP, North West — Available Nationwide', href: '#' },
              ].map(({ icon: Icon, label, value, href }) => (
                <a
                  key={`contact-${label}`}
                  href={href}
                  className="flex items-start gap-4 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                    <Icon size={18} className="text-gold" />
                  </div>
                  <div>
                    <p className="text-xs font-600 tracking-wide uppercase text-muted-foreground mb-0.5">
                      {label}
                    </p>
                    <p className="text-sm font-500 text-foreground group-hover:text-gold transition-colors">
                      {value}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div className="glass-panel rounded-2xl p-8 lg:p-10">
            <h3 className="text-lg font-700 text-foreground mb-6">Send a Booking Request</h3>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-600 tracking-wide text-muted-foreground mb-1.5">
                    Full Name <span className="text-gold">*</span>
                  </label>
                  <input
                    {...register('name', { required: 'Full name is required' })}
                    className="w-full px-4 py-2.5 rounded-lg bg-input border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold/60 focus:ring-1 focus:ring-gold/30 transition-colors"
                    placeholder="Your full name"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-600 tracking-wide text-muted-foreground mb-1.5">
                    Email Address <span className="text-gold">*</span>
                  </label>
                  <input
                    type="email"
                    {...register('email', {
                      required: 'Email is required',
                      pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' },
                    })}
                    className="w-full px-4 py-2.5 rounded-lg bg-input border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold/60 focus:ring-1 focus:ring-gold/30 transition-colors"
                    placeholder="your@email.com"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-600 tracking-wide text-muted-foreground mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    {...register('phone')}
                    className="w-full px-4 py-2.5 rounded-lg bg-input border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold/60 focus:ring-1 focus:ring-gold/30 transition-colors"
                    placeholder="+27 84 842 0189"
                  />
                </div>

                <div>
                  <label className="block text-xs font-600 tracking-wide text-muted-foreground mb-1.5">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    {...register('preferredDate')}
                    className="w-full px-4 py-2.5 rounded-lg bg-input border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold/60 focus:ring-1 focus:ring-gold/30 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-600 tracking-wide text-muted-foreground mb-1.5">
                  Event Type <span className="text-gold">*</span>
                </label>
                <select
                  {...register('eventType', { required: 'Please select an event type' })}
                  className="w-full px-4 py-2.5 rounded-lg bg-input border border-border text-sm text-foreground focus:outline-none focus:border-gold/60 focus:ring-1 focus:ring-gold/30 transition-colors"
                >
                  <option value="">Select event type...</option>
                  {eventTypes.map((type) => (
                    <option key={`event-type-${type}`} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
                {errors.eventType && (
                  <p className="mt-1 text-xs text-red-400">{errors.eventType.message}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-600 tracking-wide text-muted-foreground mb-1.5">
                  Tell Us About Your Vision
                </label>
                <textarea
                  {...register('message')}
                  rows={4}
                  className="w-full px-4 py-2.5 rounded-lg bg-input border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold/60 focus:ring-1 focus:ring-gold/30 transition-colors resize-none"
                  placeholder="Describe your event, vision, style preferences, or any questions you have..."
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2.5 px-6 py-3.5 bg-gold text-primary-foreground text-sm font-600 tracking-wide rounded-lg hover:bg-gold-light disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 hover:scale-[1.01] active:scale-[0.99] shadow-gold-sm hover:shadow-gold-md"
                style={{ minWidth: '200px' }}
              >
                {loading ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Sending Request...
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Send Booking Request
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}