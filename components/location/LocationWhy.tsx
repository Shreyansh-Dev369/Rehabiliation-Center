import { FadeIn } from '@/components/ui/pulse-section';
import type { LocationPage } from '@/lib/locations/types';

type Props = { location: LocationPage };

export function LocationWhy({ location }: Props) {
 const { heading, points } = location.whyHere;

 return (
 <section className="bg-teal-muted/40 py-24 md:py-32 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <FadeIn>
 <div className="max-w-2xl mb-14 md:mb-16">
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-4">
 01 — Why families from {location.city} come here
 </div>
 <h2 className="font-display text-[36px] md:text-[48px] leading-[1.05] text-ink">
 {heading}
 </h2>
 </div>
 </FadeIn>

 <FadeIn delay={0.1}>
 <div className="relative rounded-card bg-white border border-border-light overflow-hidden">
 <div
 aria-hidden
 className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-border-light pointer-events-none"
 />
 <div
 aria-hidden
 className="hidden md:block absolute left-0 right-0 top-1/2 h-px bg-border-light pointer-events-none"
 />

 <div className="grid grid-cols-1 md:grid-cols-2 relative">
 {points.map((point, i) => {
 const isFirst = i === 0;
 return (
 <article
 key={point.title}
 className={`p-8 md:p-12 lg:p-14 ${
 !isFirst ? 'border-t border-border-light md:border-t-0': ''
 }`}
 >
 <div className="flex items-start gap-5">
 <span className="font-display text-4xl md:text-5xl text-teal/25 leading-none shrink-0">
 0{i + 1}
 </span>
 <div className="flex-1">
 <h3 className="font-display text-[22px] md:text-[26px] leading-[1.15] text-ink mb-3">
 {point.title}
 </h3>
 <p className="text-[15.5px] md:text-[16px] leading-[1.65] text-body">
 {point.body}
 </p>
 </div>
 </div>
 </article>
 );
 })}
 </div>
 </div>
 </FadeIn>
 </div>
 </section>
 );
}
