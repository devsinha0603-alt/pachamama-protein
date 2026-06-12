'use client';

import { useState, useEffect } from 'react';
import { brands } from '@/lib/data';
import {
  BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell, LabelList, CartesianGrid,
} from 'recharts';

function useTheme() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const sync = () => setDark(document.documentElement.classList.contains('dark'));
    sync();
    const obs = new MutationObserver(sync);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => obs.disconnect();
  }, []);
  return dark;
}

export function SourceChart() {
  const dark = useTheme();

  const data = [
    { label: 'Pea + Brown Rice', count: brands.filter(b => /pea/i.test(b.protein_source) && /rice/i.test(b.protein_source)).length },
    { label: 'Pea + Pumpkin', count: brands.filter(b => /pea/i.test(b.protein_source) && /pumpkin/i.test(b.protein_source)).length },
    { label: 'Pea Isolate only', count: brands.filter(b => /pea protein isolate/i.test(b.protein_source) && !/rice|pumpkin/i.test(b.protein_source)).length },
    { label: 'Fermented Yeast', count: brands.filter(b => /yeast/i.test(b.protein_source)).length },
    { label: 'Moong Dal', count: 0 },
  ];

  const ACCENT = dark ? '#D26B53' : '#B5503C';
  const MUTED = dark ? '#9B9690' : '#6B6660';
  const GRID = dark ? '#2A2723' : '#D9D2C4';
  const INK = dark ? '#F2EEE5' : '#1A1815';

  return (
    <div>
      <div className="label text-[#6B6660] dark:text-[#9B9690] mb-3">Protein source distribution</div>
      <div className="h-72">
        <ResponsiveContainer>
          <BarChart data={data} layout="vertical" margin={{ top: 0, right: 30, left: 0, bottom: 0 }}>
            <CartesianGrid horizontal={false} stroke={GRID} />
            <XAxis type="number" domain={[0, 8]} stroke={MUTED} fontSize={11} tickLine={false} />
            <YAxis
              dataKey="label" type="category" stroke={MUTED} fontSize={12}
              width={130} tick={{ fill: MUTED }} tickLine={false} axisLine={false}
            />
            <Bar dataKey="count" radius={[0, 2, 2, 0]} barSize={24}>
              {data.map((d, i) => (
                <Cell
                  key={i}
                  fill={d.label === 'Moong Dal' ? ACCENT : (i === 0 ? INK : MUTED)}
                  fillOpacity={d.label === 'Moong Dal' ? 0.3 : 1}
                  stroke={d.label === 'Moong Dal' ? ACCENT : 'none'}
                  strokeWidth={d.label === 'Moong Dal' ? 1.5 : 0}
                  strokeDasharray={d.label === 'Moong Dal' ? '4 3' : ''}
                />
              ))}
              <LabelList
                dataKey="count"
                position="right"
                fill={INK}
                className="num"
                fontSize={12}
                formatter={(v: number) => v === 0 ? '0 ← Pachamama' : v}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
