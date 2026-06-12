import Link from 'next/link';
import { notFound } from 'next/navigation';
import { brands, getBrand } from '@/lib/data';

export function generateStaticParams() {
  return brands.map((b) => ({ slug: b.id }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const b = getBrand(params.slug);
  return {
    title: b ? `${b.name} — Plant Protein Intelligence` : 'Brand not found',
    description: b?.positioning,
  };
}

export default function BrandPage({ params }: { params: { slug: string } }) {
  const b = getBrand(params.slug);
  if (!b) notFound();

  // Find peers in same cluster
  const peers = brands.filter((x) => x.cluster === b.cluster && x.id !== b.id).slice(0, 3);
  const idx = brands.findIndex((x) => x.id === b.id);
  const prev = brands[(idx - 1 + brands.length) % brands.length];
  const next = brands[(idx + 1) % brands.length];

  return (
    <div className="pt-12 md:pt-16 pb-20">
      <div className="mx-auto max-w-8xl px-6 md:px-10">
        <Link href="/brands" className="text-xs text-muted dark:text-muted-dark hover:text-clay dark:hover:text-clay-dark inline-flex items-center gap-1.5 mb-8">
          ← Back to all brands
        </Link>

        {/* Hero */}
        <div className="grid lg:grid-cols-12 gap-10 mb-16">
          <div className="lg:col-span-7">
            <div className="eyebrow text-clay dark:text-clay-dark mb-4">{b.cluster}</div>
            <h1 className="display-tight text-5xl md:text-6xl lg:text-7xl text-ink dark:text-ink-dark mb-5">
              {b.name}
            </h1>
            <div className="font-display italic text-xl text-muted dark:text-muted-dark mb-6 leading-snug">
              {b.product}
            </div>
            <p className="text-[15px] md:text-base text-ink dark:text-ink-dark leading-relaxed max-w-2xl">
              {b.positioning}
            </p>
            {b.website && (
              <a href={b.website} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs text-clay dark:text-clay-dark hover:underline mt-4">
                Official site ↗
              </a>
            )}
          </div>

          {/* Spec sidebar */}
          <div className="lg:col-span-5">
            <div className="card divide-y divide-rule dark:divide-rule-dark">
              <Stat label="Price per kg" value={b.price_per_kg ? `₹${b.price_per_kg.toLocaleString('en-IN')}` : '—'} accent />
              <Stat label="Pack size" value={b.pack_g ? `${b.pack_g} g` : '—'} />
              <Stat label="Protein per scoop" value={b.protein_g ? `${b.protein_g} g` : '—'} />
              <Stat label="Serving size" value={b.serving_g ? `${b.serving_g} g` : '—'} />
              <Stat label="Protein source" value={b.protein_source} />
              <Stat label="Sweetener" value={b.sweetener || '—'} />
              <Stat label="Ingredients" value={b.ingredient_count ? `${b.ingredient_count} listed` : '—'} />
              <Stat label="Flavours" value={`${b.flavors.length || 0} variants`} />
            </div>
          </div>
        </div>

        {/* Strengths / Weaknesses */}
        {(b.strengths.length || b.weaknesses.length) > 0 && (
          <div className="grid md:grid-cols-2 gap-px bg-rule dark:bg-rule-dark border border-rule dark:border-rule-dark mb-16">
            <div className="bg-canvas dark:bg-canvas-dark p-7 md:p-8">
              <div className="eyebrow text-sage dark:text-sage-dark mb-3">Strengths</div>
              <ul className="space-y-3">
                {b.strengths.map((s) => (
                  <li key={s} className="flex gap-3 text-[14px] text-ink dark:text-ink-dark leading-relaxed">
                    <span className="text-sage dark:text-sage-dark mt-1">+</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-canvas dark:bg-canvas-dark p-7 md:p-8">
              <div className="eyebrow text-clay dark:text-clay-dark mb-3">Weaknesses</div>
              <ul className="space-y-3">
                {b.weaknesses.map((s) => (
                  <li key={s} className="flex gap-3 text-[14px] text-ink dark:text-ink-dark leading-relaxed">
                    <span className="text-clay dark:text-clay-dark mt-1">−</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Functional matrix */}
        <div className="rule pt-12 mb-16">
          <div className="eyebrow text-clay dark:text-clay-dark mb-4">Functional profile</div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-rule dark:bg-rule-dark border border-rule dark:border-rule-dark">
            <Flag label="Digestive enzymes" yes={b.digestive_enzymes} />
            <Flag label="Probiotics" yes={b.probiotics} />
            <Flag label="Added vitamins" yes={b.added_vitamins} />
            <Flag label="Sugar-free claim" yes={b.sugar_free} />
            <Flag label="No artificial sweeteners" yes={b.artificial_sweetener_free} />
            <Flag label="BCAA disclosed" yes={!!b.bcaa_claim} value={b.bcaa_claim} />
            <Flag label="EAA disclosed" yes={!!b.eaa_claim} value={b.eaa_claim} />
            <Flag label="Third-party certs" yes={b.certifications.length > 0} value={`${b.certifications.length} shown`} />
          </div>
        </div>

        {/* Ingredients */}
        {b.full_ingredients.length > 0 && (
          <div className="rule pt-12 mb-16">
            <div className="eyebrow text-clay dark:text-clay-dark mb-3">Ingredient panel</div>
            <h2 className="display-tight text-3xl md:text-4xl text-ink dark:text-ink-dark mb-6">As declared on pack</h2>
            <div className="card p-6 md:p-8">
              <ol className="space-y-2.5">
                {b.full_ingredients.map((ing, i) => (
                  <li key={i} className="flex gap-4 text-[14px] text-ink dark:text-ink-dark leading-relaxed">
                    <span className="num text-clay dark:text-clay-dark text-xs pt-0.5 min-w-[24px]">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span>{ing}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        )}

        {/* Claims & Certifications */}
        <div className="grid md:grid-cols-2 gap-10 mb-16">
          {b.key_claims.length > 0 && (
            <div>
              <div className="eyebrow text-clay dark:text-clay-dark mb-3">Key claims</div>
              <h2 className="font-display text-2xl tracking-tightish text-ink dark:text-ink-dark mb-5">
                Claims made on the official page
              </h2>
              <ul className="space-y-2">
                {b.key_claims.map((c) => (
                  <li key={c} className="text-[14px] text-ink dark:text-ink-dark leading-relaxed border-l-2 border-rule dark:border-rule-dark pl-3 py-0.5">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {b.certifications.length > 0 && (
            <div>
              <div className="eyebrow text-clay dark:text-clay-dark mb-3">Certifications</div>
              <h2 className="font-display text-2xl tracking-tightish text-ink dark:text-ink-dark mb-5">
                Third-party validation
              </h2>
              <div className="flex flex-wrap gap-2">
                {b.certifications.map((c) => (
                  <span key={c} className="text-xs px-3 py-1.5 border border-rule dark:border-rule-dark text-ink dark:text-ink-dark">
                    {c}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Flavours */}
        {b.flavors.length > 0 && (
          <div className="rule pt-12 mb-16">
            <div className="eyebrow text-clay dark:text-clay-dark mb-3">Flavours · {b.flavors.length}</div>
            <div className="flex flex-wrap gap-2">
              {b.flavors.map((f) => (
                <span key={f} className="text-[12px] px-3 py-1.5 bg-paper dark:bg-paper-dark text-ink dark:text-ink-dark">
                  {f}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Peers */}
        {peers.length > 0 && (
          <div className="rule pt-12 mb-16">
            <div className="eyebrow text-clay dark:text-clay-dark mb-4">Similar brands in {b.cluster}</div>
            <div className="grid md:grid-cols-3 gap-4">
              {peers.map((p) => (
                <Link key={p.id} href={`/brands/${p.id}`} className="card p-5 hover:border-clay dark:hover:border-clay-dark transition-colors">
                  <div className="font-display text-lg tracking-tightish text-ink dark:text-ink-dark mb-1">{p.name}</div>
                  <div className="text-[11px] text-muted dark:text-muted-dark mb-3">{p.product}</div>
                  <div className="num text-xs text-clay dark:text-clay-dark">
                    {p.price_per_kg ? `₹${p.price_per_kg.toLocaleString('en-IN')}/kg` : '—'} · {p.protein_g ?? '—'}g protein
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Prev/Next */}
        <div className="rule pt-8 flex justify-between text-sm">
          <Link href={`/brands/${prev.id}`} className="text-muted dark:text-muted-dark hover:text-clay dark:hover:text-clay-dark">
            ← {prev.name}
          </Link>
          <Link href={`/brands/${next.id}`} className="text-muted dark:text-muted-dark hover:text-clay dark:hover:text-clay-dark">
            {next.name} →
          </Link>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="flex items-baseline justify-between px-5 py-3">
      <span className="text-[12px] text-muted dark:text-muted-dark">{label}</span>
      <span className={`num text-sm ${accent ? 'text-clay dark:text-clay-dark text-base font-medium' : 'text-ink dark:text-ink-dark'}`}>
        {value}
      </span>
    </div>
  );
}

function Flag({ label, yes, value }: { label: string; yes: boolean; value?: string | null }) {
  return (
    <div className="bg-canvas dark:bg-canvas-dark p-4">
      <div className="text-[10px] text-muted dark:text-muted-dark uppercase tracking-wider mb-2">{label}</div>
      <div className="flex items-baseline gap-2">
        <span className={`text-xs font-mono ${yes ? 'text-sage dark:text-sage-dark' : 'text-muted dark:text-muted-dark'}`}>
          {yes ? '●' : '○'}
        </span>
        <span className="text-[13px] text-ink dark:text-ink-dark">
          {value || (yes ? 'Yes' : 'No')}
        </span>
      </div>
    </div>
  );
}
