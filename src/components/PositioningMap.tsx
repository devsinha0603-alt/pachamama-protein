'use client';

import Link from 'next/link';
import { brands } from '@/lib/data';

const clusters = [
  { id: 'Clean Premium', title: 'Clean Premium', desc: 'Ingredient transparency, premium pricing, brand-led.' },
  { id: 'Minimalist', title: 'Minimalist', desc: 'Radical simplicity. Few ingredients, few claims.' },
  { id: 'Functional Wellness', title: 'Functional Wellness', desc: 'Targeted health claims, herbs, novel ingredients.' },
  { id: 'Performance', title: 'Performance', desc: 'Protein concentration, sport certs, mass-market.' },
  { id: 'Value', title: 'Value', desc: 'Price-first, scale distribution.' },
] as const;

export function PositioningMap() {
  return (
    <div>
      <div className="grid md:grid-cols-3 gap-px bg-[#D9D2C4] dark:bg-[#2A2723] border border-[#D9D2C4] dark:border-[#2A2723]">
        {clusters.map((c) => {
          const items = brands.filter((b) => b.cluster === c.id);
          return (
            <div key={c.id} className="bg-[#F6F2EA] dark:bg-[#0E0E0C] p-5">
              <div className="label text-[#6B6660] dark:text-[#9B9690] mb-2">{c.title}</div>
              <p className="text-[12px] text-[#6B6660] dark:text-[#9B9690] mb-4 leading-relaxed">{c.desc}</p>
              <ul className="space-y-1">
                {items.map((b) => (
                  <li key={b.id}>
                    <Link
                      href={`/brands/${b.id}`}
                      className="flex items-baseline justify-between text-[13px] text-[#1A1815] dark:text-[#F2EEE5] hover:text-[#B5503C] dark:hover:text-[#D26B53]"
                    >
                      <span>{b.name}</span>
                      <span className="num text-[11px] text-[#6B6660] dark:text-[#9B9690]">
                        {b.price_per_kg ? `₹${b.price_per_kg}` : '—'}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}

        {/* The empty cluster — Pachamama */}
        <div className="bg-[#F6F2EA] dark:bg-[#0E0E0C] p-5 border-l-2 border-l-[#B5503C] dark:border-l-[#D26B53]">
          <div className="label text-[#B5503C] dark:text-[#D26B53] mb-2">Unoccupied</div>
          <p className="text-[12px] text-[#6B6660] dark:text-[#9B9690] mb-4 leading-relaxed">
            Conscious-first. Taste-led. Planet-forward. No existing brand sits here.
          </p>
          <div className="border border-dashed border-[#B5503C] dark:border-[#D26B53] p-4 mt-2">
            <div className="display text-lg text-[#B5503C] dark:text-[#D26B53] mb-1">
              Pachamama Protein
            </div>
            <ul className="space-y-1 text-[12px] text-[#6B6660] dark:text-[#9B9690]">
              <li>Moong dal protein</li>
              <li>Compostable packaging</li>
              <li>Taste-first positioning</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
