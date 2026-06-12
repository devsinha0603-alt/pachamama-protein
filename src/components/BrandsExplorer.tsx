'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import type { Brand } from '@/lib/types';

type SortKey = 'price_asc' | 'price_desc' | 'protein_desc' | 'ingredients_asc' | 'ingredients_desc' | 'name';

const clusters = ['All', 'Clean Premium', 'Minimalist', 'Functional Wellness', 'Performance', 'Value'] as const;
const sweetenerFilters = ['All', 'Monk fruit', 'Stevia', 'Sucralose', 'Dates'] as const;

export function BrandsExplorer({ brands }: { brands: Brand[] }) {
  const [search, setSearch] = useState('');
  const [cluster, setCluster] = useState<(typeof clusters)[number]>('All');
  const [sweet, setSweet] = useState<(typeof sweetenerFilters)[number]>('All');
  const [enzOnly, setEnzOnly] = useState(false);
  const [probOnly, setProbOnly] = useState(false);
  const [sort, setSort] = useState<SortKey>('price_desc');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = brands.filter((b) => {
      if (cluster !== 'All' && b.cluster !== cluster) return false;
      if (sweet !== 'All') {
        const sw = b.sweetener.toLowerCase();
        if (sweet === 'Monk fruit' && !sw.includes('monk')) return false;
        if (sweet === 'Stevia' && !(sw.includes('stevia') || sw.includes('steviol'))) return false;
        if (sweet === 'Sucralose' && !sw.includes('sucralose')) return false;
        if (sweet === 'Dates' && !sw.includes('dates')) return false;
      }
      if (enzOnly && !b.digestive_enzymes) return false;
      if (probOnly && !b.probiotics) return false;
      if (q) {
        const hay = [b.name, b.product, b.positioning, b.protein_source, b.sweetener, ...b.flavors, ...b.key_claims, ...b.certifications].join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    list = [...list].sort((a, b) => {
      switch (sort) {
        case 'price_asc': return (a.price_per_kg ?? 0) - (b.price_per_kg ?? 0);
        case 'price_desc': return (b.price_per_kg ?? 0) - (a.price_per_kg ?? 0);
        case 'protein_desc': return (b.protein_g ?? 0) - (a.protein_g ?? 0);
        case 'ingredients_asc': return (a.ingredient_count ?? 99) - (b.ingredient_count ?? 99);
        case 'ingredients_desc': return (b.ingredient_count ?? 0) - (a.ingredient_count ?? 0);
        case 'name': return a.name.localeCompare(b.name);
        default: return 0;
      }
    });
    return list;
  }, [brands, search, cluster, sweet, enzOnly, probOnly, sort]);

  return (
    <div>
      {/* Filter bar */}
      <div className="card p-5 md:p-6 mb-6">
        <div className="grid lg:grid-cols-12 gap-4 items-end">
          <div className="lg:col-span-4">
            <label className="eyebrow text-muted dark:text-muted-dark block mb-2">Search</label>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Brand, ingredient, claim, certification…"
              className="w-full bg-canvas dark:bg-canvas-dark border border-rule dark:border-rule-dark px-3 py-2 text-sm text-ink dark:text-ink-dark placeholder:text-muted/60 focus:border-clay dark:focus:border-clay-dark outline-none"
            />
          </div>
          <div className="lg:col-span-3">
            <label className="eyebrow text-muted dark:text-muted-dark block mb-2">Cluster</label>
            <select
              value={cluster}
              onChange={(e) => setCluster(e.target.value as any)}
              className="w-full bg-canvas dark:bg-canvas-dark border border-rule dark:border-rule-dark px-3 py-2 text-sm text-ink dark:text-ink-dark focus:border-clay dark:focus:border-clay-dark outline-none"
            >
              {clusters.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="lg:col-span-2">
            <label className="eyebrow text-muted dark:text-muted-dark block mb-2">Sweetener</label>
            <select
              value={sweet}
              onChange={(e) => setSweet(e.target.value as any)}
              className="w-full bg-canvas dark:bg-canvas-dark border border-rule dark:border-rule-dark px-3 py-2 text-sm text-ink dark:text-ink-dark focus:border-clay dark:focus:border-clay-dark outline-none"
            >
              {sweetenerFilters.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div className="lg:col-span-3">
            <label className="eyebrow text-muted dark:text-muted-dark block mb-2">Sort by</label>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="w-full bg-canvas dark:bg-canvas-dark border border-rule dark:border-rule-dark px-3 py-2 text-sm text-ink dark:text-ink-dark focus:border-clay dark:focus:border-clay-dark outline-none"
            >
              <option value="price_desc">Price — high to low</option>
              <option value="price_asc">Price — low to high</option>
              <option value="protein_desc">Protein per scoop</option>
              <option value="ingredients_asc">Ingredient count — fewest first</option>
              <option value="ingredients_desc">Ingredient count — most first</option>
              <option value="name">Brand name (A–Z)</option>
            </select>
          </div>

          <div className="lg:col-span-12 flex flex-wrap gap-3 pt-2 border-t border-rule dark:border-rule-dark">
            <Toggle on={enzOnly} setOn={setEnzOnly} label="Has digestive enzymes" />
            <Toggle on={probOnly} setOn={setProbOnly} label="Has probiotics" />
            <button
              onClick={() => { setSearch(''); setCluster('All'); setSweet('All'); setEnzOnly(false); setProbOnly(false); setSort('price_desc'); }}
              className="ml-auto text-xs text-muted dark:text-muted-dark hover:text-clay dark:hover:text-clay-dark"
            >
              Reset filters
            </button>
          </div>
        </div>

        <div className="mt-4 text-[12px] text-muted dark:text-muted-dark">
          Showing <span className="num text-ink dark:text-ink-dark">{filtered.length}</span> of {brands.length} brands.
        </div>
      </div>

      {/* Brand table */}
      <div className="overflow-x-auto -mx-6 md:mx-0">
        <table className="w-full text-sm min-w-[900px]">
          <thead>
            <tr className="text-left border-b border-rule dark:border-rule-dark">
              <Th>Brand</Th>
              <Th align="right">Price / kg</Th>
              <Th align="right">Protein</Th>
              <Th>Source</Th>
              <Th>Sweetener</Th>
              <Th align="right">Ingredients</Th>
              <Th>Functional</Th>
              <Th>Certs</Th>
              <Th />
            </tr>
          </thead>
          <tbody className="divide-y divide-rule dark:divide-rule-dark">
            {filtered.map((b) => (
              <tr key={b.id} className="group hover:bg-paper dark:hover:bg-paper-dark transition-colors">
                <Td>
                  <Link href={`/brands/${b.id}`} className="block">
                    <div className="font-display text-[15px] text-ink dark:text-ink-dark group-hover:text-clay dark:group-hover:text-clay-dark">
                      {b.name}
                    </div>
                    <div className="text-[11px] text-muted dark:text-muted-dark">{b.cluster}</div>
                  </Link>
                </Td>
                <Td align="right" mono>{b.price_per_kg ? `₹${b.price_per_kg.toLocaleString('en-IN')}` : '—'}</Td>
                <Td align="right" mono>{b.protein_g ? `${b.protein_g}g` : '—'}</Td>
                <Td><span className="text-[12px]">{b.protein_source}</span></Td>
                <Td><span className="text-[12px]">{b.sweetener || '—'}</span></Td>
                <Td align="right" mono>{b.ingredient_count ?? '—'}</Td>
                <Td>
                  <div className="flex gap-1.5">
                    {b.digestive_enzymes && <Tag>ENZ</Tag>}
                    {b.probiotics && <Tag accent>PRO</Tag>}
                    {b.added_vitamins && <Tag>VIT</Tag>}
                  </div>
                </Td>
                <Td><span className="num text-[12px]">{b.certifications.length || 0}</span></Td>
                <Td>
                  <Link href={`/brands/${b.id}`} className="text-clay dark:text-clay-dark text-xs hover:underline">View →</Link>
                </Td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={9} className="text-center py-12 text-sm text-muted dark:text-muted-dark italic">No brands match these filters.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Th({ children, align = 'left' }: { children?: React.ReactNode; align?: 'left' | 'right' }) {
  return (
    <th className={`eyebrow text-muted dark:text-muted-dark py-3 px-3 first:pl-0 last:pr-0 ${align === 'right' ? 'text-right' : ''}`}>
      {children}
    </th>
  );
}

function Td({ children, align = 'left', mono = false }: { children?: React.ReactNode; align?: 'left' | 'right'; mono?: boolean }) {
  return (
    <td className={`py-4 px-3 first:pl-0 last:pr-0 text-ink dark:text-ink-dark ${align === 'right' ? 'text-right' : ''} ${mono ? 'num' : ''}`}>
      {children}
    </td>
  );
}

function Tag({ children, accent }: { children: React.ReactNode; accent?: boolean }) {
  return (
    <span className={`text-[9px] font-mono px-1.5 py-0.5 border ${accent ? 'border-clay text-clay dark:border-clay-dark dark:text-clay-dark' : 'border-rule text-muted dark:border-rule-dark dark:text-muted-dark'}`}>
      {children}
    </span>
  );
}

function Toggle({ on, setOn, label }: { on: boolean; setOn: (v: boolean) => void; label: string }) {
  return (
    <button
      onClick={() => setOn(!on)}
      className={`text-xs px-3 py-1.5 border transition-colors ${on ? 'border-clay bg-clay text-paper dark:border-clay-dark dark:bg-clay-dark dark:text-canvas-dark' : 'border-rule text-ink dark:border-rule-dark dark:text-ink-dark hover:border-clay dark:hover:border-clay-dark'}`}
    >
      {label}
    </button>
  );
}
