import Link from 'next/link';
import { FadeIn } from '@/components/ui/pulse-section';
import type { ServicePage } from '@/lib/services/types';

type Props = {
 service: ServicePage;
};

export function ServiceCost({ service }: Props) {
 const { heading, body } = service.cost;

 return (
 <section className="bg-white py-24 md:py-32 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <div className="max-w-3xl mx-auto text-center">
 {/* Small anchor */}
 <FadeIn>
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-5">
 07 — A note on cost
 </div>
 </FadeIn>

 {/* Top hairline */}
 <FadeIn delay={0.05}>
 <div className="w-24 h-px bg-border-cool mx-auto mb-10" />
 </FadeIn>

 {/* Heading */}
 <FadeIn delay={0.1}>
 <h2 className="font-display text-[32px] md:text-[40px] lg:text-[44px] leading-[1.1] text-ink mb-8">
 {heading}
 </h2>
 </FadeIn>

 {/* Body */}
 <FadeIn delay={0.15}>
 <p className="text-[17px] md:text-[19px] leading-[1.75] text-body">{body}</p>
 </FadeIn>

 {/* Bottom hairline + link */}
 <FadeIn delay={0.2}>
 <div className="w-24 h-px bg-border-cool mx-auto mt-10 mb-8" />
 <Link
 href="/cost-of-rehab-india"
 className="group inline-flex items-center gap-2 text-[15px] font-medium text-teal hover:gap-3 transition-all"
 >
 See the full cost breakdown
 <svg
 width="16"
 height="16"
 viewBox="0 0 16 16"
 fill="none"
 aria-hidden
 className="transition-transform group-hover:translate-x-0.5"
 >
 <path
 d="M5 8H11M11 8L8 5M11 8L8 11"
 stroke="currentColor"
 strokeWidth="1.6"
 strokeLinecap="round"
 strokeLinejoin="round"
 />
 </svg>
 </Link>
 </FadeIn>
 </div>
 </div>
 </section>
 );
}
