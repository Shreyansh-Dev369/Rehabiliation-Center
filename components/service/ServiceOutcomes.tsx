import { FadeIn } from '@/components/ui/pulse-section';
import type { ServicePage } from '@/lib/services/types';

type Props = {
 service: ServicePage;
};

export function ServiceOutcomes({ service }: Props) {
 const { heading, intro, stats, durationBody } = service.outcomes;

 return (
 <section className="bg-snow py-24 md:py-32 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
 {/* Left: heading + stats stack */}
 <div className="lg:col-span-6">
 <FadeIn>
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-4">
 07 — Outcomes
 </div>
 <h2 className="font-display text-[36px] md:text-[48px] leading-[1.05] text-ink mb-6">
 {heading}
 </h2>
 <p className="text-[17px] md:text-[18px] leading-[1.7] text-body max-w-lg">
 {intro}
 </p>
 </FadeIn>

 <div className="mt-14 border-t border-border-cool">
 {stats.map((stat, i) => (
 <FadeIn key={stat.label} delay={0.1 + i * 0.06}>
 <div className="flex items-baseline justify-between gap-4 py-6 border-b border-border-cool">
 <span className="font-display text-[44px] md:text-[56px] leading-none text-teal tabular-nums">
 {stat.value}
 </span>
 <span className="font-mono text-[11px] uppercase tracking-widest text-muted text-right max-w-[220px]">
 {stat.label}
 </span>
 </div>
 </FadeIn>
 ))}
 </div>
 </div>

 {/* Right: duration framing — sticks to the top while stats scroll */}
 <div className="lg:col-span-6">
 <FadeIn delay={0.1}>
 <div className="lg:sticky lg:top-28 rounded-card bg-white border border-border-light p-8 md:p-10 lg:p-12">
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-5">
 A realistic timeline
 </div>
 <p className="text-[17px] md:text-[18px] leading-[1.75] text-body">
 {durationBody}
 </p>
 </div>
 </FadeIn>
 </div>
 </div>
 </div>
 </section>
 );
}
