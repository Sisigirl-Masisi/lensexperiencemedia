'use client';

import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';

const data = [
  { month: 'Jan', bookings: 8 },
  { month: 'Feb', bookings: 14 },
  { month: 'Mar', bookings: 11 },
  { month: 'Apr', bookings: 19 },
  { month: 'May', bookings: 22 },
  { month: 'Jun', bookings: 17 },
  { month: 'Jul', bookings: 9 },
];

type TooltipProps = {
  active?: boolean;
  payload?: Array<{ value: number }>;
  label?: string;
};

function CustomTooltip({ active, payload, label }: TooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-card border border-border rounded-lg px-3 py-2 shadow-card">
      <p className="text-xs font-600 text-muted-foreground mb-1">{label} 2026</p>
      <p className="text-sm font-700 text-foreground">
        {payload[0].value}{' '}
        <span className="text-xs font-500 text-muted-foreground">requests</span>
      </p>
    </div>
  );
}

export default function BookingsBarChart() {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={data} barSize={28}>
        <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
        <XAxis
          dataKey="month"
          tick={{ fill: 'var(--muted-foreground)', fontSize: 11 }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tick={{ fill: 'var(--muted-foreground)', fontSize: 11 }}
          axisLine={false}
          tickLine={false}
          width={28}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(201,168,76,0.06)' }} />
        <Bar dataKey="bookings" radius={[4, 4, 0, 0]}>
          {data.map((entry, index) => (
            <Cell
              key={`bar-cell-${index}`}
              fill={entry.bookings === Math.max(...data.map((d) => d.bookings)) ? 'var(--primary)' : 'var(--muted)'}
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}