'use client';

import React from 'react';
import { Images, Grid3X3, Calendar, MessageSquare, TrendingUp, Minus } from 'lucide-react';
import { useOverview } from '../useOverview';

const colorConfig: Record<string, string> = {
  gold: 'bg-primary/10 text-gold',
  blue: 'bg-blue-500/10 text-blue-400',
  green: 'bg-emerald-500/10 text-emerald-400',
  amber: 'bg-amber-500/10 text-amber-400',
};

type Trend = 'up' | 'neutral' | 'alert';
const trendConfig = {
  up: { icon: TrendingUp, className: 'text-emerald-400' },
  neutral: { icon: Minus, className: 'text-muted-foreground' },
  alert: { icon: TrendingUp, className: 'text-amber-400' },
};

export default function AdminMetricsGrid() {
  const { data, error, loading } = useOverview();

  const metrics: {
    id: string;
    label: string;
    description: string;
    value: string | number;
    change: string;
    trend: Trend;
    icon: React.ComponentType<{ size?: number }>;
    color: string;
  }[] = [
    {
      id: 'metric-photos',
      label: 'Portfolio Photos',
      description: 'Published gallery images',
      value: data ? data.photosPublished : '–',
      change: data ? (data.photosHidden > 0 ? `${data.photosHidden} hidden` : 'All visible') : ' ',
      trend: 'neutral',
      icon: Images,
      color: 'gold',
    },
    {
      id: 'metric-categories',
      label: 'Active Categories',
      description: 'Gallery categories',
      value: data ? data.categoriesActive : '–',
      change: data ? `${data.categoriesWithPhotos} with photos` : ' ',
      trend: 'neutral',
      icon: Grid3X3,
      color: 'blue',
    },
    {
      id: 'metric-bookings',
      label: 'Booking Requests',
      description: 'Received through the website',
      value: data ? data.bookingsTotal : '–',
      change: data ? `${data.bookingsThisMonth} this month` : ' ',
      trend: data && data.bookingsThisMonth > 0 ? 'up' : 'neutral',
      icon: Calendar,
      color: 'green',
    },
    {
      id: 'metric-messages',
      label: 'Unread Messages',
      description: 'Booking requests awaiting reply',
      value: data ? data.bookingsUnread : '–',
      change: data ? (data.bookingsUnread > 0 ? 'Needs a reply' : 'All caught up') : ' ',
      trend: data && data.bookingsUnread > 0 ? 'alert' : 'neutral',
      icon: MessageSquare,
      color: 'amber',
    },
  ];

  return (
    <div className="space-y-3">
      {error && !loading && <p className="text-sm text-red-400">{error}</p>}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric) => {
          const TrendIcon = trendConfig[metric.trend].icon;
          const trendClass = trendConfig[metric.trend].className;
          const iconColorClass = colorConfig[metric.color] ?? colorConfig.gold;
          const isAlert = metric.trend === 'alert';

          return (
            <div
              key={metric.id}
              className={`relative p-5 rounded-xl border card-hover ${
                isAlert
                  ? 'bg-amber-500/5 border-amber-500/30 hover:border-amber-500/50'
                  : 'bg-card border-border hover:border-gold/30'
              }`}
            >
              {isAlert && <div className="absolute top-3 right-3 w-2 h-2 rounded-full bg-amber-500 animate-pulse" />}

              <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-4 ${iconColorClass}`}>
                <metric.icon size={18} />
              </div>

              <div className="stat-number text-2xl font-800 text-foreground mb-1">{metric.value}</div>
              <p className="text-xs font-600 text-foreground mb-1 leading-snug">{metric.label}</p>
              <p className="text-xs text-muted-foreground mb-3 leading-snug">{metric.description}</p>

              <div className={`flex items-center gap-1.5 text-xs font-500 ${trendClass}`}>
                <TrendIcon size={12} />
                <span>{metric.change}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}