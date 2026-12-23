'use client';

import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

const data = [
  { name: 'Weddings', value: 68, color: '#C9A84C' },
  { name: 'Graduations', value: 42, color: '#8B6914' },
  { name: 'Portraits', value: 35, color: '#F0C060' },
  { name: 'Couples', value: 28, color: '#5A4A2A' },
  { name: 'Family', value: 24, color: '#3A3020' },
  { name: 'Events', value: 31, color: '#7A6030' },
  { name: 'Corporate', value: 19, color: '#2A2010' },
];

type TooltipProps = {
  active?: boolean;
  payload?: Array<{ name: string; value: number }>;
};

function CustomTooltip({ active, payload }: TooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-card border border-border rounded-lg px-3 py-2 shadow-card">
      <p className="text-xs font-600 text-foreground">{payload[0].name}</p>
      <p className="text-sm font-700 text-gold">{payload[0].value} photos</p>
    </div>
  );
}

export default function CategoryPieChart() {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={55}
          outerRadius={80}
          paddingAngle={3}
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell key={`pie-cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
        <Legend
          iconSize={8}
          iconType="circle"
          formatter={(value) => (
            <span style={{ color: 'var(--muted-foreground)', fontSize: '11px' }}>{value}</span>
          )}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}