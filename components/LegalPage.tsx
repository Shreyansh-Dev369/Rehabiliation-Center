import type { ReactNode } from 'react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { FadeIn } from '@/components/ui/pulse-section';
import { BreadcrumbSchema } from '@/components/SchemaOrg';

type Props = {
 title: string;
 lastUpdated: string;
 breadcrumbs: { name: string; href: string }[];
 children: ReactNode;
};

export function LegalPage({ title, lastUpdated, breadcrumbs, children }: Props) {
 return (
 <>
 <BreadcrumbSchema items={breadcrumbs} />

 <section className="bg-white pt-12 md:pt-16 pb-8 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <Breadcrumbs items={breadcrumbs} />
 <div className="max-w-3xl mt-6">
 <FadeIn>
 <div className="inline-flex items-center gap-2 rounded-full border border-border-cool bg-snow px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-muted mb-7">
 Legal
 </div>
 </FadeIn>
 <FadeIn delay={0.05}>
 <h1 className="font-display text-[clamp(32px,5vw,56px)] leading-[1.05] tracking-[-0.02em] text-ink mb-4">
 {title}
 </h1>
 </FadeIn>
 <FadeIn delay={0.1}>
 <p className="font-mono text-[11px] uppercase tracking-widest text-muted">
 Last updated {lastUpdated}
 </p>
 </FadeIn>
 </div>
 </div>
 </section>

 <section className="bg-white py-14 md:py-20">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <article className="max-w-3xl prose-legal text-[16px] leading-[1.75] text-body">
 {children}
 </article>
 </div>
 </section>
 </>
 );
}
