import Link from 'next/link';
import { FadeIn } from '@/components/ui/pulse-section';
import type { ServicePage } from '@/lib/services/types';

type Props = {
 service: ServicePage;
};

const localCareLinks: Record<string, { intro: string; items: { label: string; href: string; note: string }[] }> = {
 'alcohol-addiction-treatment': {
 intro: 'Families often compare alcohol care by city before they call. These pages explain how admissions work from the areas we serve most often.',
 items: [
 { label: 'Alcohol rehab in Noida', href: '/alcohol-rehab-in-noida', note: 'Local admission from the Sector 92 facility.' },
 { label: 'Alcohol rehab in Delhi', href: '/alcohol-rehab-in-delhi', note: 'Practical travel, privacy, and family involvement.' },
 { label: 'Alcohol treatment in Noida', href: '/alcohol-addiction-treatment-in-noida', note: 'Treatment pathway for Noida families.' },
 { label: 'Alcohol treatment in Delhi NCR', href: '/alcohol-addiction-treatment-in-delhi-ncr', note: 'NCR-wide admission guidance.' },
 ],
 },
 'drug-addiction-treatment': {
 intro: 'Drug treatment depends on the substance, withdrawal risk, and home environment. These local guides help families compare the next step clearly.',
 items: [
 { label: 'Drug rehab in Noida', href: '/drug-rehab-in-noida', note: 'Residential care close to the facility.' },
 { label: 'Drug rehab in Delhi', href: '/drug-rehab-in-delhi', note: 'Delhi family access with Noida separation.' },
 { label: 'Drug treatment in Noida', href: '/drug-addiction-treatment-in-noida', note: 'Clinical pathway for local families.' },
 { label: 'Drug treatment in Delhi NCR', href: '/drug-addiction-treatment-in-delhi-ncr', note: 'NCR admission and pickup context.' },
 ],
 },
 'detox-program-india': {
 intro: 'Detox should be planned around clinical risk, not convenience. These pages explain supervised withdrawal support access for nearby families.',
 items: [
 { label: 'Detox centre in Noida', href: '/detox-centre-in-noida', note: 'Local withdrawal monitoring access.' },
 { label: 'Detox centre in Delhi NCR', href: '/detox-centre-in-delhi-ncr', note: 'NCR-wide detox admission context.' },
 { label: 'Withdrawal management', href: '/withdrawal-management', note: 'How detox and withdrawal care connect.' },
 { label: 'Detox centre in Delhi', href: '/detox-centre-in-delhi', note: 'For Delhi families comparing supervised care.' },
 ],
 },
};

export function ServiceRelated({ service }: Props) {
 const { related, hero, slug } = service;
 const localLinks = localCareLinks[slug];

 return (
 <section className="bg-snow py-24 md:py-32 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 {/* Intro — split header (title left, context right) */}
 <FadeIn>
 <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 md:mb-16">
 <div>
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-4">
 09 — Related programmes
 </div>
 <h2 className="font-display text-[36px] md:text-[48px] leading-[1.05] text-ink max-w-2xl">
 {`Continue exploring —\nadjacent treatment pathways.`}
 </h2>
 </div>
 <div className="md:text-right shrink-0">
 <div className="font-mono text-[11px] uppercase tracking-widest text-muted">
 {related.length} programmes · Linked to {hero.eyebrow.toLowerCase()}
 </div>
 </div>
 </div>
 </FadeIn>

 {/* 4-card row */}
 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
 {related.map((item, i) => (
 <FadeIn key={item.slug} delay={i * 0.05}>
 <Link
 href={`/${item.slug}`}
 className="group block h-full rounded-card bg-white border border-border-light p-7 md:p-8 hover:border-teal hover:bg-teal-muted/30 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(200, 78, 133,0.1)] transition-all"
 >
 <div className="flex flex-col h-full gap-8">
 {/* Index number */}
 <div className="font-display text-3xl md:text-4xl text-teal/30 leading-none group-hover:text-teal transition-colors tabular-nums">
 {String(i + 1).padStart(2, '0')}
 </div>

 {/* Title + tagline */}
 <div className="flex-1">
 <h3 className="font-display text-[22px] md:text-[24px] leading-[1.15] text-ink mb-3">
 {item.title}
 </h3>
 <p className="text-[14px] leading-[1.6] text-body">{item.tagline}</p>
 </div>

 {/* Arrow link */}
 <div className="flex items-center gap-2 text-teal text-sm font-medium">
 Explore
 <svg
 width="16"
 height="16"
 viewBox="0 0 16 16"
 fill="none"
 aria-hidden
 className="transition-transform group-hover:translate-x-1"
 >
 <path
 d="M5 8H11M11 8L8 5M11 8L8 11"
 stroke="currentColor"
 strokeWidth="1.6"
 strokeLinecap="round"
 strokeLinejoin="round"
 />
 </svg>
 </div>
 </div>
 </Link>
 </FadeIn>
 ))}
 </div>

 {localLinks && (
 <FadeIn delay={0.08}>
 <div className="mt-14 md:mt-16 rounded-card border border-border-light bg-white p-7 md:p-9">
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
 <div className="lg:col-span-4">
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-4">
 Local admission guides
 </div>
 <p className="text-[15.5px] md:text-[16px] leading-[1.7] text-body">
 {localLinks.intro}
 </p>
 </div>
 <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
 {localLinks.items.map((item) => (
 <Link
 key={item.href}
 href={item.href}
 className="group rounded-card border border-border-light bg-snow/70 px-5 py-4 transition-all hover:border-teal hover:bg-teal-muted/35"
 >
 <div className="font-display text-[18px] leading-tight text-ink group-hover:text-teal transition-colors">
 {item.label}
 </div>
 <p className="mt-2 text-[13.5px] leading-[1.55] text-body">
 {item.note}
 </p>
 </Link>
 ))}
 </div>
 </div>
 </div>
 </FadeIn>
 )}
 </div>
 </section>
 );
}
