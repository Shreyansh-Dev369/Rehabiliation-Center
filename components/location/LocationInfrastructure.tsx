import { FadeIn } from '@/components/ui/pulse-section';
import type { LocationPage } from '@/lib/locations/types';

type Props = { location: LocationPage };

export function LocationInfrastructure({ location }: Props) {
 const { heading, intro, sections } = location.infrastructure;

 return (
 <section className="bg-ink text-white py-24 md:py-32 relative overflow-hidden border-b border-white/10">
 <div
 aria-hidden
 className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full bg-teal/15 blur-3xl pointer-events-none"
 />

 <div className="relative max-w-container mx-auto px-5 md:px-6">
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16 md:mb-20">
 <div className="lg:col-span-5">
 <FadeIn>
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal-sage mb-4">
 03 — Local infrastructure
 </div>
 <h2 className="font-display text-[36px] md:text-[48px] leading-[1.05]">
 {heading}
 </h2>
 </FadeIn>
 </div>
 <div className="lg:col-span-7 lg:pt-6">
 <FadeIn delay={0.08}>
 <p className="text-[17px] md:text-[18px] leading-[1.7] text-white/75 max-w-2xl">
 {intro}
 </p>
 </FadeIn>
 </div>
 </div>

 <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
 {sections.map((section, i) => (
 <FadeIn key={section.label} delay={i * 0.05}>
 <article className="h-full rounded-card border border-white/10 bg-white/[0.03] p-7 md:p-8">
 <div className="flex items-baseline gap-3 mb-6 pb-5 border-b border-white/10">
 <span className="font-display text-3xl text-teal-sage leading-none">
 {String(i + 1).padStart(2, '0')}
 </span>
 <h3 className="font-display text-xl text-white leading-tight">
 {section.label}
 </h3>
 </div>
 <ul className="space-y-3">
 {section.items.map((item) => (
 <li
 key={item}
 className="flex gap-3 text-[14.5px] leading-[1.6] text-white/75"
 >
 <span
 aria-hidden
 className="shrink-0 mt-[0.55rem] w-1.5 h-1.5 rounded-full bg-teal-sage"
 />
 <span>{item}</span>
 </li>
 ))}
 </ul>
 </article>
 </FadeIn>
 ))}
 </div>
 </div>
 </section>
 );
}
