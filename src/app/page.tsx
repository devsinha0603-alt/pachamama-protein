import Link from 'next/link';
import { brands, metrics, gaps, whyOpen, playbook, timeline, mistakes, asset } from '@/lib/data';
import { PositioningMap } from '@/components/PositioningMap';
import { SourceChart } from '@/components/IngredientCharts';
import { BrandsExplorer } from '@/components/BrandsExplorer';

const fmt = (n: number) => `₹${n.toLocaleString('en-IN')}`;

export default function HomePage() {
  return (
    <div className="animate-enter">

      {/* ===== SCREEN 1 — PROVOCATION ===== */}
      <section className="pt-24 md:pt-36 pb-20 md:pb-28">
        <div className="mx-auto max-w-5xl px-6">
          <p className="label text-[#B5503C] dark:text-[#D26B53] mb-8">
            Indian plant protein market · June 2026 · 10 brands analysed
          </p>
          <h1 className="display text-[40px] sm:text-[56px] md:text-[72px] text-[#1A1815] dark:text-[#F2EEE5] max-w-4xl">
            Ten brands.{' '}
            <span className="text-[#6B6660] dark:text-[#9B9690]">One formula.</span>{' '}
            <em className="font-light">None built for what Pachamama is building.</em>
          </h1>
          <p className="mt-10 max-w-2xl text-[17px] leading-relaxed text-[#6B6660] dark:text-[#9B9690]">
            We analysed the ten leading plant protein brands in India — their pricing,
            formulations, ingredients, certifications, and positioning. What we found:
            the market has converged on one template. The gaps are specific, measurable,
            and exactly where Pachamama sits.
          </p>
        </div>
      </section>

      {/* ===== SCREEN 2 — MARKET SNAPSHOT ===== */}
      <section id="market" className="rule py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-6">
          <p className="label text-[#6B6660] dark:text-[#9B9690] mb-6">The market as it is</p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-[#D9D2C4] dark:bg-[#2A2723] border border-[#D9D2C4] dark:border-[#2A2723]">
            <KPI value={fmt(metrics.avg_price_per_kg)} label="Average price / kg" sub="across 10 brands" />
            <KPI value={`${metrics.most_common_protein_count}/10`} label="Use pea protein" sub="The dominant source" accent />
            <KPI value="0/10" label="Use moong dal" sub="Zero brands" accent />
            <KPI value="0/10" label="Compostable packaging" sub="Zero brands" accent />
          </div>

          <div className="mt-16 grid md:grid-cols-2 gap-16">
            <div>
              <h2 className="display text-3xl md:text-4xl text-[#1A1815] dark:text-[#F2EEE5] mb-5">
                What the category converged on
              </h2>
              <p className="text-[15px] leading-relaxed text-[#6B6660] dark:text-[#9B9690] mb-4">
                Six of ten brands use an identical pea + brown rice blend. Eight deliver
                24–26g per scoop. All ten lead with chocolate. Seven include digestive
                enzymes. The products are structurally identical — differentiation happens
                in branding and copy, not in the powder.
              </p>
              <p className="text-[15px] leading-relaxed text-[#6B6660] dark:text-[#9B9690]">
                That means a genuinely different product — different source, different
                packaging, different customer — doesn't enter a crowded market. It enters
                an empty one.
              </p>
            </div>
            <div>
              <SourceChart />
            </div>
          </div>
        </div>
      </section>

      {/* ===== SCREEN 3 — THE COMPETITIVE MAP ===== */}
      <section className="rule py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-6">
          <p className="label text-[#6B6660] dark:text-[#9B9690] mb-6">Where does Pachamama sit?</p>
          <h2 className="display text-3xl md:text-4xl text-[#1A1815] dark:text-[#F2EEE5] mb-3 max-w-xl">
            Every brand clusters into five groups. Pachamama doesn't fit any of them.
          </h2>
          <p className="text-[15px] leading-relaxed text-[#6B6660] dark:text-[#9B9690] mb-12 max-w-2xl">
            That's the point. The competitive map below shows where the existing brands sit —
            and the empty position no one occupies.
          </p>
          <PositioningMap />
        </div>
      </section>

      {/* ===== SCREEN 4 — THE THREE GAPS ===== */}
      <section id="gaps" className="rule py-16 md:py-24 bg-[#FBF8F1] dark:bg-[#161513]">
        <div className="mx-auto max-w-5xl px-6">
          <p className="label text-[#B5503C] dark:text-[#D26B53] mb-6">The gap is real</p>
          <h2 className="display text-3xl md:text-4xl text-[#1A1815] dark:text-[#F2EEE5] mb-12 max-w-xl">
            Three things zero brands in the market have
          </h2>

          <div className="grid md:grid-cols-3 gap-px bg-[#D9D2C4] dark:bg-[#2A2723]">
            {gaps.map((g) => (
              <div key={g.title} className="bg-[#F6F2EA] dark:bg-[#0E0E0C] p-8">
                <div className="num text-[48px] md:text-[56px] text-[#B5503C] dark:text-[#D26B53] leading-none mb-4">
                  {g.metric}
                </div>
                <h3 className="display text-xl text-[#1A1815] dark:text-[#F2EEE5] mb-3">
                  {g.title}
                </h3>
                <p className="text-[14px] leading-relaxed text-[#6B6660] dark:text-[#9B9690]">
                  {g.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 rule-b pb-2 pt-6">
            <p className="text-[14px] text-[#1A1815] dark:text-[#F2EEE5]">
              <span className="font-medium">Pachamama has all three.</span>{' '}
              <span className="text-[#6B6660] dark:text-[#9B9690]">
                Moong dal protein. Compostable packaging. Taste-first positioning.
                That intersection is empty in this market.
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* ===== SCREEN 5 — WHY THE GAP IS STILL OPEN ===== */}
      <section className="rule py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-6">
          <p className="label text-[#6B6660] dark:text-[#9B9690] mb-6">Why hasn't someone done this already?</p>
          <h2 className="display text-3xl md:text-4xl text-[#1A1815] dark:text-[#F2EEE5] mb-12 max-w-2xl">
            The gap exists because closing it requires being a different kind of company
          </h2>

          <div className="space-y-0 divide-y divide-[#D9D2C4] dark:divide-[#2A2723]">
            {whyOpen.map((w) => (
              <div key={w.title} className="grid md:grid-cols-12 gap-4 py-8">
                <div className="md:col-span-4">
                  <h3 className="display text-xl text-[#1A1815] dark:text-[#F2EEE5] leading-snug">
                    {w.title}
                  </h3>
                </div>
                <div className="md:col-span-8">
                  <p className="text-[15px] leading-relaxed text-[#6B6660] dark:text-[#9B9690]">
                    {w.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SCREEN 6 — TIMELINE ===== */}
      <section className="rule py-16 md:py-24 bg-[#FBF8F1] dark:bg-[#161513]">
        <div className="mx-auto max-w-5xl px-6">
          <p className="label text-[#6B6660] dark:text-[#9B9690] mb-6">What comes next?</p>
          <h2 className="display text-3xl md:text-4xl text-[#1A1815] dark:text-[#F2EEE5] mb-12 max-w-xl">
            A timeline for the first eighteen months
          </h2>

          <div className="space-y-0 divide-y divide-[#D9D2C4] dark:divide-[#2A2723]">
            {timeline.map((t) => (
              <div key={t.phase} className="grid md:grid-cols-12 gap-4 py-8">
                <div className="md:col-span-3">
                  <div className="label text-[#B5503C] dark:text-[#D26B53] mb-1">{t.phase}</div>
                  <h3 className="display text-xl text-[#1A1815] dark:text-[#F2EEE5]">{t.title}</h3>
                </div>
                <div className="md:col-span-9">
                  <ul className="space-y-3">
                    {t.items.map((item) => (
                      <li key={item} className="text-[14px] leading-relaxed text-[#1A1815] dark:text-[#F2EEE5] flex gap-3">
                        <span className="text-[#B5503C] dark:text-[#D26B53] mt-0.5 shrink-0">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SCREEN 7 — PACHAMAMA PLAYBOOK ===== */}
      <section id="playbook" className="rule py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-6">
          <p className="label text-[#B5503C] dark:text-[#D26B53] mb-6">The Pachamama playbook</p>
          <h2 className="display text-3xl md:text-4xl text-[#1A1815] dark:text-[#F2EEE5] mb-3 max-w-xl">
            What the data says this brand should do
          </h2>
          <p className="text-[15px] leading-relaxed text-[#6B6660] dark:text-[#9B9690] mb-12 max-w-2xl">
            Every recommendation below is derived from the competitive dataset —
            what works, what doesn't, and what no one has tried yet.
          </p>

          <div className="divide-y divide-[#D9D2C4] dark:divide-[#2A2723] border-y border-[#D9D2C4] dark:border-[#2A2723]">
            {playbook.map((p) => (
              <div key={p.label} className="grid md:grid-cols-12 gap-3 py-5">
                <div className="md:col-span-2 label text-[#6B6660] dark:text-[#9B9690] pt-1">{p.label}</div>
                <div className="md:col-span-4 text-[15px] text-[#1A1815] dark:text-[#F2EEE5] font-medium">{p.value}</div>
                <div className="md:col-span-6 text-[13px] text-[#6B6660] dark:text-[#9B9690] italic leading-relaxed">{p.why}</div>
              </div>
            ))}
          </div>

          {/* Mistakes */}
          <div className="mt-16">
            <h3 className="display text-2xl text-[#1A1815] dark:text-[#F2EEE5] mb-6">
              What not to do
            </h3>
            <div className="space-y-0 divide-y divide-[#D9D2C4] dark:divide-[#2A2723]">
              {mistakes.map((m) => (
                <div key={m.do_not} className="grid md:grid-cols-12 gap-4 py-5">
                  <div className="md:col-span-5 text-[14px] text-[#1A1815] dark:text-[#F2EEE5] font-medium">
                    {m.do_not}
                  </div>
                  <div className="md:col-span-7 text-[13px] text-[#6B6660] dark:text-[#9B9690] italic leading-relaxed">
                    {m.why}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== SCREEN 8 — THE ANSWER ===== */}
      <section className="rule py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-6">
          <p className="label text-[#B5503C] dark:text-[#D26B53] mb-8">The answer</p>
          <h2 className="display text-3xl md:text-[44px] text-[#1A1815] dark:text-[#F2EEE5] leading-tight mb-8">
            Is there a real position for Pachamama Protein?
          </h2>
          <div className="space-y-5 text-[17px] leading-relaxed text-[#1A1815] dark:text-[#F2EEE5]">
            <p>
              Yes. The data shows a specific, unoccupied position in the Indian plant protein
              market. No brand in the analysed set uses moong dal protein. No brand has a
              compostable packaging story. No brand leads with taste over macros.
            </p>
            <p className="text-[#6B6660] dark:text-[#9B9690]">
              These aren't gaps that will close by accident. They require a different supply chain,
              a different packaging commitment, and a different kind of founder — someone who built
              an audience around food rather than fitness, and who brings the credibility to make
              "this tastes good and the packaging goes back to the earth" feel real rather than
              aspirational.
            </p>
            <p>
              The window is open. The position is defensible. The question isn't whether
              the opportunity exists — it's whether the founding team can execute the product,
              certification, and content infrastructure to hold it before a fast follower tries.
            </p>
          </div>

          <div className="mt-12 flex flex-wrap gap-4">
            <a
              href={asset('/downloads/report.docx')}
              className="text-sm text-[#B5503C] dark:text-[#D26B53] hover:underline"
            >
              ↓ Download full report (DOCX)
            </a>
            <a
              href={asset('/downloads/dataset1.csv')}
              className="text-sm text-[#6B6660] dark:text-[#9B9690] hover:underline"
            >
              ↓ Dataset 1 (CSV)
            </a>
            <a
              href={asset('/downloads/dataset2.csv')}
              className="text-sm text-[#6B6660] dark:text-[#9B9690] hover:underline"
            >
              ↓ Dataset 2 (CSV)
            </a>
          </div>
        </div>
      </section>

      {/* ===== DIVIDER ===== */}
      <div className="rule" />
      <div className="py-10 text-center">
        <p className="label text-[#6B6660] dark:text-[#9B9690] mb-2">Below</p>
        <p className="text-[15px] text-[#1A1815] dark:text-[#F2EEE5]">
          The full competitive dataset — ten brands, every field, searchable and sortable.
        </p>
      </div>
      <div className="rule" />

      {/* ===== SCREEN 9 — FULL RESEARCH ===== */}
      <section id="research" className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="display text-3xl md:text-4xl text-[#1A1815] dark:text-[#F2EEE5] mb-3">
            Full competitive dataset
          </h2>
          <p className="text-[15px] leading-relaxed text-[#6B6660] dark:text-[#9B9690] mb-10 max-w-2xl">
            Ten brands. Pricing, formulation, ingredients, certifications, and claims —
            verified from official sources and packaging panels. Click any brand for the full profile.
          </p>
          <BrandsExplorer brands={brands} />
        </div>
      </section>
    </div>
  );
}

function KPI({ value, label, sub, accent }: { value: string; label: string; sub: string; accent?: boolean }) {
  return (
    <div className="bg-[#F6F2EA] dark:bg-[#0E0E0C] p-5 md:p-6">
      <div className={`num text-[32px] md:text-[40px] leading-none mb-3 ${accent ? 'text-[#B5503C] dark:text-[#D26B53]' : 'text-[#1A1815] dark:text-[#F2EEE5]'}`}>
        {value}
      </div>
      <div className="text-[13px] text-[#1A1815] dark:text-[#F2EEE5] mb-1">{label}</div>
      <div className="text-[11px] text-[#6B6660] dark:text-[#9B9690]">{sub}</div>
    </div>
  );
}
