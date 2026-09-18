import { FadeIn } from '@/components/ui/pulse-section';
import { PickupCalculator } from '@/components/ui/pickup-calculator';
import { pickupQuote, formatEta } from '@/lib/distance';
import type { LocationPage } from '@/lib/locations/types';

type Props = { location: LocationPage };

export function LocationPickupBlock({ location }: Props) {
 const quote = pickupQuote(location.distanceKm);
 const etaText = formatEta(quote.minutes);

 return (
 <section className="bg-snow py-24 md:py-32 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-14">
 <FadeIn>
 <div>
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-4">
 04 — Pickup from {location.city}
 </div>
 <h2 className="font-display text-[36px] md:text-[48px] leading-[1.05] text-ink max-w-2xl">
 Pickup calculator pre-set for {location.city}.
 </h2>
 </div>
 </FadeIn>
 <FadeIn delay={0.05}>
 <div className="md:text-right shrink-0">
 <div className="font-mono text-[11px] uppercase tracking-widest text-muted mb-1">
 {location.city} → Noida HQ
 </div>
 <div className="font-display text-2xl text-ink">
 {location.distanceKm} km · {etaText}
 </div>
 </div>
 </FadeIn>
 </div>

 <FadeIn delay={0.1}>
 <PickupCalculator />
 </FadeIn>
 </div>
 </section>
 );
}
