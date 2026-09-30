import { Button } from '@/components/Button';
import { FadeIn } from '@/components/ui/pulse-section';
import { SITE, telLink, waLink } from '@/lib/site';
import type { ServicePage } from '@/lib/services/types';

type Props = {
 service: ServicePage;
};

export function ServiceFinalCTA({ service }: Props) {
 const { hero } = service;
 const serviceName = hero.eyebrow;

 return (
 <section className="bg-ink text-white relative overflow-hidden">
 {/* Subtle teal radial glow — minimal, not animated */}
 <div
 aria-hidden
 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] rounded-full bg-teal/15 blur-3xl pointer-events-none"
 />

 <div className="relative max-w-container mx-auto px-5 md:px-6 py-28 md:py-36">
 <div className="max-w-4xl mx-auto text-center">
 {/* Small anchor */}
 <FadeIn>
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal-sage mb-6">
 10 — The first step
 </div>
 </FadeIn>

 {/* Headline */}
 <FadeIn delay={0.05}>
 <h2 className="font-display text-[clamp(40px,6vw,72px)] leading-[1.02] tracking-[-0.02em] mb-8">
 {`You have done the hardest part\u2014\nyou started looking.`}
 <span className="block">
 <span className="text-teal-sage">Now let us help.</span>
 </span>
 </h2>
 </FadeIn>

 {/* Supporting line */}
 <FadeIn delay={0.1}>
 <p className="text-[17px] md:text-[19px] leading-[1.7] text-white/75 max-w-xl mx-auto mb-10">
 One confidential call. Our admissions team listens, assesses, and tells you — honestly
 — what {serviceName.toLowerCase()} at SimranShri would look like for your family.
 </p>
 </FadeIn>

 {/* CTAs */}
 <FadeIn delay={0.15}>
 <div className="flex flex-wrap gap-3 justify-center items-center">
 <Button href={telLink} variant="white" size="lg" withArrow>
 Call {SITE.phone}
 </Button>
 <Button
 href={waLink(`Hi, I need help with ${serviceName.toLowerCase()}.`)}
 variant="ghost"
 size="lg"
 className="text-white hover:text-teal-sage"
 >
 WhatsApp Now
 </Button>
 </div>
 </FadeIn>

 {/* Trust line */}
 <FadeIn delay={0.2}>
 <p className="mt-10 font-mono text-[11px] uppercase tracking-widest text-white/45">
 Confidential · Government approved · 24×7
 </p>
 </FadeIn>
 </div>
 </div>
 </section>
 );
}
