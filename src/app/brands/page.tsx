import { brands } from '@/lib/data';
import { BrandsExplorer } from '@/components/BrandsExplorer';

export const metadata = {
  title: 'Brand Comparison — Plant Protein Intelligence',
  description: 'Search and compare 10 leading Indian plant protein brands across price, formulation, certifications, and claims.',
};

export default function BrandsPage() {
  return (
    <div className="pt-16 md:pt-20 pb-20">
      <div className="mx-auto max-w-8xl px-6 md:px-10">
        <div className="grid md:grid-cols-12 gap-6 items-end mb-12">
          <div className="md:col-span-9">
            <div className="eyebrow text-clay dark:text-clay-dark mb-3">Brand explorer</div>
            <h1 className="display-tight text-4xl md:text-5xl lg:text-6xl text-ink dark:text-ink-dark mb-4">
              Ten brands. One comparable view.
            </h1>
            <p className="text-[15px] text-muted dark:text-muted-dark max-w-2xl">
              Search, filter, and sort the full competitive set. Click any brand for the full profile —
              ingredient panel, certifications, claims, strengths, and weaknesses.
            </p>
          </div>
          <div className="md:col-span-3 md:text-right">
            <div className="num text-5xl md:text-7xl text-rule dark:text-rule-dark">10</div>
          </div>
        </div>

        <BrandsExplorer brands={brands} />
      </div>
    </div>
  );
}
