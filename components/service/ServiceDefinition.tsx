import { FadeIn } from '@/components/ui/pulse-section';
import type { ServicePage } from '@/lib/services/types';

type Props = {
 service: ServicePage;
};

export function ServiceDefinition({ service }: Props) {
 const { heading, body } = service.whatItIs;
 const paragraphs = body.split('\n\n').filter(Boolean);
 const firstPara = paragraphs[0] ?? '';
 const restParas = paragraphs.slice(1);

 // Split first paragraph for a drop-cap treatment on the first letter
 const firstChar = firstPara.charAt(0);
 const restOfFirstPara = firstPara.slice(1);

 return (
 <section className="bg-white py-24 md:py-32 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
 {/* Left: anchor number + heading */}
 <div className="lg:col-span-4">
 <FadeIn>
 <div className="lg:sticky lg:top-28">
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-4">
 01 — Definition
 </div>
 <h2 className="font-display text-[36px] md:text-[44px] leading-[1.1] text-ink">
 {heading}
 </h2>
 </div>
 </FadeIn>
 </div>

 {/* Right: editorial body with drop-cap + paragraphs + pull quote */}
 <div className="lg:col-span-8">
 <FadeIn delay={0.1}>
 <article className="max-w-3xl">
 <p className="text-[19px] md:text-[20px] leading-[1.7] text-body">
 <span className="float-left font-display text-[72px] md:text-[84px] leading-[0.85] text-teal mr-3 mt-1">
 {firstChar}
 </span>
 {restOfFirstPara}
 </p>

 {restParas.length > 0 && (
 <>
 {/* Second paragraph as a full-width pull quote — breaks the block */}
 {restParas[0] && (
 <blockquote className="my-12 pl-6 border-l-2 border-teal">
 <p className="font-display text-[26px] md:text-[30px] leading-[1.3] text-ink">
 {restParas[0]}
 </p>
 </blockquote>
 )}

 {restParas.slice(1).map((para, i) => (
 <p
 key={i}
 className="text-[18px] md:text-[19px] leading-[1.7] text-body mt-6"
 >
 {para}
 </p>
 ))}
 </>
 )}
 </article>
 </FadeIn>
 </div>
 </div>
 </div>
 </section>
 );
}
