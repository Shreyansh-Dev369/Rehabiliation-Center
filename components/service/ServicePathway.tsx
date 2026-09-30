import { FadeIn } from '@/components/ui/pulse-section';
import type { ServicePage } from '@/lib/services/types';

type Props = {
 service: ServicePage;
};

export function ServicePathway({ service }: Props) {
 const { heading, intro, stages } = service.pathway;

 return (
 <section className="bg-ink text-white py-24 md:py-32 relative overflow-hidden border-b border-white/10">
 {/* Subtle teal radial glow, anchored top */}
 <div
 aria-hidden
 className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full bg-teal/15 blur-3xl pointer-events-none"
 />

 <div className="relative max-w-container mx-auto px-5 md:px-6">
 {/* Intro */}
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16 md:mb-20">
 <div className="lg:col-span-5">
 <FadeIn>
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal-sage mb-4">
 04 — The pathway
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

 {/* Pathway timeline */}
 <div className="relative">
 {/* Continuous horizontal rail — desktop */}
 <div
 aria-hidden
 className="hidden lg:block absolute top-[22px] left-[calc(10%-32px)] right-[calc(10%-32px)] h-px bg-gradient-to-r from-teal-sage/20 via-teal-sage/50 to-teal-sage/20"
 />
 {/* Continuous vertical rail — mobile */}
 <div
 aria-hidden
 className="lg:hidden absolute top-6 bottom-6 left-[22px] w-px bg-gradient-to-b from-teal-sage/50 via-teal-sage/40 to-teal-sage/10"
 />

 <ol className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-6 relative">
 {stages.map((stage, i) => (
 <FadeIn key={stage.title} delay={i * 0.08}>
 <li className="relative pl-16 lg:pl-0 lg:pt-16">
 {/* Stage dot anchored on the rail */}
 <div className="absolute lg:top-0 lg:left-0 left-0 top-1 w-11 h-11 rounded-full bg-ink border-2 border-teal-sage flex items-center justify-center shadow-[0_0_0_6px_rgba(17,17,17,1)]">
 <span className="font-mono text-[11px] font-semibold text-teal-sage">
 {String(i + 1).padStart(2, '0')}
 </span>
 </div>

 {/* Duration chip — always single line */}
 {stage.duration && (
 <div className="inline-block whitespace-nowrap font-mono text-[10px] uppercase tracking-widest text-teal-sage bg-teal-sage/10 border border-teal-sage/25 px-2.5 py-1 rounded-full mb-3">
 {stage.duration}
 </div>
 )}

 {/* Stage title — hard 2-line lock for visual parity across all cards */}
 <h3 className="font-display text-[22px] lg:text-[24px] leading-[1.15] text-white mb-3 max-w-xs whitespace-pre-line line-clamp-2 min-h-[2.3em]">
 {stage.title}
 </h3>
 <p className="text-[14.5px] lg:text-[14px] leading-[1.65] text-white/70 max-w-xs">
 {stage.body}
 </p>
 </li>
 </FadeIn>
 ))}
 </ol>
 </div>
 </div>
 </section>
 );
}
