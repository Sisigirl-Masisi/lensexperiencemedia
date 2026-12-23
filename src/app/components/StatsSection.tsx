'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Camera, Heart, Award, Star } from 'lucide-react';

const stats = [
  { id: 'stat-photos', icon: Camera, value: 2847, suffix: '+', label: 'Photos Captured', color: 'text-gold' },
  { id: 'stat-clients', icon: Heart, value: 312, suffix: '+', label: 'Happy Clients', color: 'text-gold' },
  { id: 'stat-years', icon: Award, value: 8, suffix: '', label: 'Years of Excellence', color: 'text-gold' },
  { id: 'stat-rating', icon: Star, value: 4.9, suffix: '', label: 'Average Rating', color: 'text-gold' },
];

function AnimatedCounter({ value, suffix, duration = 2000 }: { value: number; suffix: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    const isDecimal = value % 1 !== 0;
    const steps = 60;
    const stepDuration = duration / steps;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = isDecimal
        ? Math.round(value * eased * 10) / 10
        : Math.round(value * eased);
      setCount(current);
      if (step >= steps) clearInterval(timer);
    }, stepDuration);
    return () => clearInterval(timer);
  }, [started, value, duration]);

  return (
    <span ref={ref} className="stat-number">
      {value % 1 !== 0 ? count.toFixed(1) : count}
      {suffix}
    </span>
  );
}

export default function StatsSection() {
  return (
    <section className="py-16 bg-card border-y border-border">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x divide-border">
          {stats.map((stat, i) => (
            <div
              key={stat.id}
              className="flex flex-col items-center text-center px-6 py-4"
              style={{
                animationDelay: `${i * 0.1}s`,
              }}
            >
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <stat.icon size={18} className={stat.color} />
              </div>
              <div className="text-3xl xl:text-4xl font-800 text-foreground mb-1 stat-number">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-xs font-500 tracking-widest uppercase text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}