'use client';

import React from 'react';
import dynamic from 'next/dynamic';

const BookingsBarChart = dynamic(() => import('./BookingsBarChart'), { ssr: false });
const CategoryPieChart = dynamic(() => import('./CategoryPieChart'), { ssr: false });

export default function AdminChartsRow() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 bg-card border border-border rounded-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-sm font-700 text-foreground">Monthly Booking Requests</h3>
            <p className="text-xs text-muted-foreground mt-0.5">January – July 2026</p>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-primary/10 text-gold text-xs font-600">
            +24% vs last year
          </span>
        </div>
        <BookingsBarChart />
      </div>

      <div className="bg-card border border-border rounded-xl p-6">
        <div className="mb-6">
          <h3 className="text-sm font-700 text-foreground">Portfolio by Category</h3>
          <p className="text-xs text-muted-foreground mt-0.5">Distribution of 247 photos</p>
        </div>
        <CategoryPieChart />
      </div>
    </div>
  );
}