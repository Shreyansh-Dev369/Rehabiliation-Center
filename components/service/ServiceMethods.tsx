import { FadeIn } from '@/components/ui/pulse-section';
import type { ServicePage } from '@/lib/services/types';

type Props = {
 service: ServicePage;
};

export function ServiceMethods({ service }: Props) {
 const { heading, intro, items } = service.methods;

 return (
 <section className="bg-white py-24 md:py-32 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 {/* Intro — 5/7 split, heading left, intro paragraph right */}
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16 md:mb-20">
 <div className="lg:col-span-5">
 <FadeIn>
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-4">
 05 — Clinical methods
 </div>
 <h2 className="font-display text-[36px] md:text-[48px] leading-[1.05] text-ink">
 {heading}
 </h2>
 </FadeIn>
 </div>
 <div className="lg:col-span-7 lg:pt-6">
 <FadeIn delay={0.08}>
 <p className="text-[17px] md:text-[18px] leading-[1.7] text-body max-w-2xl">
 {intro}
 </p>
 </FadeIn>
 </div>
 </div>

 {/* Methods list — asymmetric 2-column rows with hairline dividers */}
 <ul className="border-t border-border-light">
 {items.map((method, i) => (
 <FadeIn key={method.name}>
 <li className="group border-b border-border-light py-8 md:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10 items-start transition-colors hover:bg-snow/40">
 {/* Left: index + method name */}
 <div className="md:col-span-5 flex gap-5">
 <span className="font-mono text-xs text-muted pt-1.5 shrink-0 w-6 tabular-nums">
 {String(i + 1).padStart(2, '0')}
 </span>
 <h3 className="font-display text-[22px] md:text-[26px] leading-[1.15] text-ink">
 {method.name}
 </h3>
 </div>

 {/* Right: description */}
 <div className="md:col-span-7 md:pt-2">
 <p className="text-[15.5px] md:text-[16px] leading-[1.65] text-body">
 {method.description}
 </p>
 </div>
 </li>
 </FadeIn>
 ))}
 </ul>
 </div>
 </section>
 );
}
