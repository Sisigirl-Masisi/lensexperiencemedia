'use client';

import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

type Slice = { name: string; value: number };

const COLORS = [
  '#C9A84C', '#8B6914', '#F0C060', '#7A6030', '#5A4A2A', '#B8923A',
  '#D9B866', '#3A3020', '#9C7A2E', '#E6CD8A', '#6B5522', '#A8884A',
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
      <p className="text-sm font-700 text-gold">
        {payload[0].value} photo{payload[0].value === 1 ? '' : 's'}
      </p>
    </div>
  );
}

export default function CategoryPieChart({ data }: { data: Slice[] }) {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <PieChart>
        <Pie data={data} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={3} dataKey="value">
          {data.map((entry, index) => (
            <Cell key={`pie-cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
        <Legend
          iconSize={8}
          iconType="circle"
          formatter={(value) => <span style={{ color: 'var(--muted-foreground)', fontSize: '11px' }}>{value}</span>}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}