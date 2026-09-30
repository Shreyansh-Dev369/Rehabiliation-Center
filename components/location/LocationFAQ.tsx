import { FAQ } from '@/components/FAQ';
import { Button } from '@/components/Button';
import { FadeIn } from '@/components/ui/pulse-section';
import { SITE, telLink, waLink } from '@/lib/site';
import type { LocationPage } from '@/lib/locations/types';

type Props = { location: LocationPage };

export function LocationFAQ({ location }: Props) {
 return (
 <section className="bg-white py-24 md:py-32 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
 <div className="lg:col-span-5">
 <div className="lg:sticky lg:top-28">
 <FadeIn>
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-4">
 05 — {location.city} questions
 </div>
 <h2 className="font-display text-[36px] md:text-[48px] leading-[1.05] text-ink mb-6 whitespace-pre-line">
 {`Questions families from ${location.city}\nask most.`}
 </h2>
 <p className="text-[17px] md:text-[18px] leading-[1.7] text-body mb-8 max-w-md">
 {`If your question isn\u2019t here, call us. Our admissions team answers honestly, at any hour.`}
 </p>
 </FadeIn>

 <FadeIn delay={0.1}>
 <div className="flex flex-wrap gap-3">
 <Button href={telLink} variant="primary" withArrow>
 Call {SITE.phone}
 </Button>
 <Button
 href={waLink(`Hi, I need help with addiction treatment — calling from ${location.city}.`)}
 variant="secondary"
 >
 WhatsApp Now
 </Button>
 </div>
 </FadeIn>

 <FadeIn delay={0.15}>
 <div className="mt-8 font-mono text-[11px] uppercase tracking-widest text-muted">
 {location.faqs.length} questions · {location.city}
 </div>
 </FadeIn>
 </div>
 </div>

 <div className="lg:col-span-7">
 <FadeIn delay={0.1}>
 <FAQ questions={location.faqs} />
 </FadeIn>
 </div>
 </div>
 </div>
 </section>
 );
}
