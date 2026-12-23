'use client';

import React from 'react';
import { Images, Grid3X3, Star, Handshake, Package, Calendar, MessageSquare, TrendingUp, TrendingDown, Minus } from 'lucide-react';

const metrics = [
  {
    id: 'metric-photos',
    label: 'Portfolio Photos',
    value: 247,
    change: '+12 this month',
    trend: 'up',
    icon: Images,
    description: 'Published gallery images',
    color: 'gold',
  },
  {
    id: 'metric-categories',
    label: 'Active Categories',
    value: 10,
    change: 'All active',
    trend: 'neutral',
    icon: Grid3X3,
    description: 'Gallery categories',
    color: 'blue',
  },
  {
    id: 'metric-testimonials',
    label: 'Testimonials',
    value: 38,
    change: '+3 this month',
    trend: 'up',
    icon: Star,
    description: 'Published client reviews',
    color: 'gold',
  },
  {
    id: 'metric-collaborations',
    label: 'Collaborations',
    value: 12,
    change: '+1 new partner',
    trend: 'up',
    icon: Handshake,
    description: 'Active partner brands',
    color: 'green',
  },
  {
    id: 'metric-packages',
    label: 'Active Packages',
    value: 6,
    change: 'No changes',
    trend: 'neutral',
    icon: Package,
    description: 'Published pricing packages',
    color: 'blue',
  },
  {
    id: 'metric-events',
    label: 'Upcoming Events',
    value: 3,
    change: 'Next: Snap Sunset',
    trend: 'up',
    icon: Calendar,
    description: 'Scheduled events',
    color: 'gold',
  },
  {
    id: 'metric-messages',
    label: 'Unread Messages',
    value: 4,
    change: '2 urgent responses needed',
    trend: 'alert',
    icon: MessageSquare,
    description: 'Booking requests awaiting reply',
    color: 'amber',
  },
];

const trendConfig = {
  up: { icon: TrendingUp, className: 'text-emerald-400' },
  down: { icon: TrendingDown, className: 'text-red-400' },
  neutral: { icon: Minus, className: 'text-muted-foreground' },
  alert: { icon: TrendingUp, className: 'text-amber-400' },
};

const colorConfig: Record<string, string> = {
  gold: 'bg-primary/10 text-gold',
  blue: 'bg-blue-500/10 text-blue-400',
  green: 'bg-emerald-500/10 text-emerald-400',
  amber: 'bg-amber-500/10 text-amber-400',
};

export default function AdminMetricsGrid() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-7 gap-4">
      {metrics.map((metric) => {
        const TrendIcon = trendConfig[metric.trend].icon;
        const trendClass = trendConfig[metric.trend].className;
        const iconColorClass = colorConfig[metric.color] ?? colorConfig.gold;
        const isAlert = metric.trend === 'alert';

        return (
          <div
            key={metric.id}
            className={`relative p-5 rounded-xl border card-hover cursor-pointer ${
              isAlert
                ? 'bg-amber-500/5 border-amber-500/30 hover:border-amber-500/50' :'bg-card border-border hover:border-gold/30'
            }`}
          >
            {isAlert && (
              <div className="absolute top-3 right-3 w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            )}

            <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-4 ${iconColorClass}`}>
              <metric.icon size={18} />
            </div>

            <div className="stat-number text-2xl font-800 text-foreground mb-1">
              {metric.value}
            </div>

            <p className="text-xs font-600 text-foreground mb-1 leading-snug">
              {metric.label}
            </p>

            <p className="text-xs text-muted-foreground mb-3 leading-snug">
              {metric.description}
            </p>

            <div className={`flex items-center gap-1.5 text-xs font-500 ${trendClass}`}>
              <TrendIcon size={12} />
              <span>{metric.change}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}