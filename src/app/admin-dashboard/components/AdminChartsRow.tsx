'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { useOverview } from '../useOverview';

const BookingsBarChart = dynamic(() => import('./BookingsBarChart'), { ssr: false });
const CategoryPieChart = dynamic(() => import('./CategoryPieChart'), { ssr: false });

export default function AdminChartsRow() {
  const { data, error, loading } = useOverview();

  const monthlyTotal = data ? data.monthly.reduce((sum, m) => sum + m.bookings, 0) : 0;
  const rangeLabel = data ? `${data.monthly[0].full} – ${data.monthly[data.monthly.length - 1].full}` : ' ';
  const message = (text: string, isError = false) => (
    <div className={`h-[200px] flex items-center justify-center text-sm ${isError ? 'text-red-400' : 'text-muted-foreground'}`}>
      {text}
    </div>
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 bg-card border border-border rounded-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-sm font-700 text-foreground">Monthly Booking Requests</h3>
            <p className="text-xs text-muted-foreground mt-0.5">{rangeLabel}</p>
          </div>
          {data && (
            <span className="px-2.5 py-1 rounded-full bg-primary/10 text-gold text-xs font-600">
              {monthlyTotal} in 6 months
            </span>
          )}
        </div>
        {loading && message('Loading...')}
        {error && !loading && message(error, true)}
        {data && (monthlyTotal === 0 ? message('No booking requests yet') : <BookingsBarChart data={data.monthly} />)}
      </div>

      <div className="bg-card border border-border rounded-xl p-6">
        <div className="mb-6">
          <h3 className="text-sm font-700 text-foreground">Portfolio by Category</h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            {data ? `Distribution of ${data.photosPublished} published photos` : ' '}
          </p>
        </div>
        {loading && message('Loading...')}
        {error && !loading && message(error, true)}
        {data && (data.byCategory.length === 0 ? message('No published photos yet') : <CategoryPieChart data={data.byCategory} />)}
      </div>
    </div>
  );
}