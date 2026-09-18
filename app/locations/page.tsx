import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Button } from '@/components/Button';
import { FadeIn } from '@/components/ui/pulse-section';
import { AnimatedBlob } from '@/components/ui/animated-blob';
import { BreadcrumbSchema } from '@/components/SchemaOrg';
import { SITE, telLink, waLink } from '@/lib/site';

const PAGE_URL = '/locations';
export const metadata: Metadata = {
 title: 'Locations We Serve | SimranShri Rehabilitation Centre',
 description:
 'SimranShri Rehabilitation Centre is based in Noida, serving families across Delhi NCR, UP, Rajasthan, Haryana, Punjab, and Uttarakhand. Pickup coordinated across all locations; remote aftercare for distant cities.',
 keywords: [
 'rehab centre locations india',
 'rehab near me north india',
 'de-addiction centre locations',
 'rehab noida delhi ncr',
 'addiction treatment serving',
 ],
 alternates: { canonical: `${SITE.url}${PAGE_URL}` },
};

const breadcrumbs = [
 { name: 'Home', href: '/' },
 { name: 'Locations', href: PAGE_URL },
];

const locations = [
 { slug: 'rehab-centre-noida', city: 'Noida', distanceKm: 0, eta: 'HQ', region: 'Delhi NCR' },
 { slug: 'rehab-centre-delhi', city: 'Delhi', distanceKm: 25, eta: '~45 min', region: 'Delhi NCR' },
 { slug: 'rehab-centre-ghaziabad', city: 'Ghaziabad', distanceKm: 24, eta: '~45 min', region: 'Delhi NCR' },
 { slug: 'rehab-centre-faridabad', city: 'Faridabad', distanceKm: 20, eta: '~40 min', region: 'Delhi NCR' },
 { slug: 'rehab-centre-gurugram', city: 'Gurugram', distanceKm: 35, eta: '~55 min', region: 'Delhi NCR' },
 { slug: 'rehab-centre-meerut', city: 'Meerut', distanceKm: 50, eta: '~1h 15m', region: 'Western UP' },
 { slug: 'rehab-centre-agra', city: 'Agra', distanceKm: 175, eta: '~3h 40m', region: 'Western UP' },
 { slug: 'rehab-centre-jaipur', city: 'Jaipur', distanceKm: 225, eta: '~4h 30m', region: 'Rajasthan' },
 { slug: 'rehab-centre-chandigarh', city: 'Chandigarh', distanceKm: 245, eta: '~4h 30m', region: 'Punjab' },
 { slug: 'rehab-centre-lucknow', city: 'Lucknow', distanceKm: 500, eta: '~7h 30m', region: 'Central UP' },
 { slug: 'rehab-centre-kanpur', city: 'Kanpur', distanceKm: 445, eta: '~7h 30m', region: 'Central UP' },
];

// Group by region
const regions = Array.from(new Set(locations.map((l) => l.region)));

const cityGuides = [
 {
 label: 'Alcohol rehab in Delhi',
 href: '/alcohol-rehab-in-delhi',
 note: 'For Delhi families comparing supervised alcohol treatment outside the immediate home environment.',
 },
 {
 label: 'Drug rehab in Noida',
 href: '/drug-rehab-in-noida',
 note: 'For local families who need residential drug treatment and family involvement.',
 },
 {
 label: 'Nasha mukti kendra in Ghaziabad',
 href: '/nasha-mukti-kendra-in-ghaziabad',
 note: 'For Ghaziabad families comparing clinical care with practical travel to Noida.',
 },
 {
 label: 'Detox centre in Delhi NCR',
 href: '/detox-centre-in-delhi-ncr',
 note: 'For urgent withdrawal planning across the NCR corridor.',
 },
 {
 label: 'Rehabilitation centre in Gurugram',
 href: '/rehabilitation-centre-in-gurugram',
 note: 'For Gurugram families seeking privacy and structured residential care.',
 },
 {
 label: 'De-addiction centre in Meerut',
 href: '/de-addiction-centre-in-meerut',
 note: 'For Western UP families comparing a Approved Noida programme.',
 },
];

export default function Page() {
 return (
 <>
 <BreadcrumbSchema items={breadcrumbs} />

 {/* HERO */}
 <section className="bg-white pt-12 md:pt-16 pb-16 md:pb-20 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <Breadcrumbs items={breadcrumbs} />

 <div className="max-w-3xl mt-6">
 <FadeIn>
 <div className="inline-flex items-center gap-2 rounded-full border border-teal/20 bg-teal-muted px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-teal mb-7">
 <span className="w-1.5 h-1.5 rounded-full bg-teal" />
 Locations we serve
 </div>
 </FadeIn>
 <FadeIn delay={0.05}>
 <h1 className="font-display text-[clamp(36px,5.5vw,64px)] leading-[1.02] tracking-[-0.02em] text-ink mb-6">
 Based in Noida. Serving families across North India.
 </h1>
 </FadeIn>
 <FadeIn delay={0.1}>
 <p className="text-lg md:text-xl text-body leading-relaxed">
 Our only facility is in Sector 92, Noida. From there, we coordinate admission
 pickup across Delhi NCR and facilitate treatment for families across Rajasthan,
 Haryana, Punjab, Uttarakhand, and the rest of Uttar Pradesh.
 </p>
 </FadeIn>
 <FadeIn delay={0.15}>
 <div className="mt-8 flex flex-wrap gap-3">
 <Button href={telLink} variant="primary" withArrow>
 Call Admissions ({SITE.phone})
 </Button>
 <Button href={waLink('Hi, I\u2019d like to know if you serve my city.')} variant="secondary">
 WhatsApp Now
 </Button>
 </div>
 </FadeIn>
 </div>
 </div>
 </section>

 {/* Regions */}
 {regions.map((region, rIdx) => {
 const cities = locations.filter((l) => l.region === region);
 return (
 <section
 key={region}
 className={`${rIdx % 2 === 0 ? 'bg-snow': 'bg-white'} py-20 md:py-24 border-b border-border-light`}
 >
 <div className="max-w-container mx-auto px-5 md:px-6">
 <FadeIn>
 <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
 <div>
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-3">
 0{rIdx + 1} — {region}
 </div>
 <h2 className="font-display text-[28px] md:text-[36px] leading-[1.1] text-ink">
 {cities.length} {cities.length === 1 ? 'city': 'cities'} served from Noida
 </h2>
 </div>
 </div>
 </FadeIn>

 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
 {cities.map((city, i) => (
 <FadeIn key={city.slug} delay={i * 0.04}>
 <Link
 href={`/${city.slug}`}
 className="group block h-full rounded-card bg-white border border-border-light p-7 md:p-8 hover:border-teal hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(200, 78, 133,0.1)] transition-all"
 >
 <div className="flex flex-col h-full">
 <div className="flex items-baseline justify-between gap-3 mb-4">
 <h3 className="font-display text-[24px] md:text-[28px] text-ink leading-tight">
 {city.city}
 </h3>
 {city.distanceKm === 0 ? (
 <span className="font-mono text-[10px] uppercase tracking-widest text-teal bg-teal-muted px-2.5 py-1 rounded-full whitespace-nowrap">
 HQ
 </span>
 ): (
 <span className="font-mono text-[10px] uppercase tracking-widest text-muted whitespace-nowrap">
 {city.distanceKm} km
 </span>
 )}
 </div>

 <div className="font-mono text-[11px] uppercase tracking-widest text-muted mb-5">
 {city.distanceKm === 0 ? 'Head office': `${city.eta} pickup`}
 </div>

 <div className="mt-auto flex items-center gap-2 text-teal text-sm font-medium">
 View {city.city} page
 <svg
 width="14"
 height="14"
 viewBox="0 0 16 16"
 fill="none"
 aria-hidden
 className="transition-transform group-hover:translate-x-1"
 >
 <path d="M5 8H11M11 8L8 5M11 8L8 11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
 </svg>
 </div>
 </div>
 </Link>
 </FadeIn>
 ))}
 </div>
 </div>
 </section>
 );
 })}

 {/* Pickup note */}
 <section className="bg-white py-16 md:py-20 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <div className="max-w-3xl mx-auto text-center">
 <FadeIn>
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-5">
 Outside listed cities?
 </div>
 <h2 className="font-display text-[28px] md:text-[36px] leading-[1.1] text-ink mb-5">
 We still serve families across North India.
 </h2>
 <p className="text-[16px] md:text-[17px] leading-[1.7] text-body">
 Pickup service extends beyond these listed cities on a case-by-case basis.
 Call our admissions desk to check coverage for your specific location.
 Remote family therapy and aftercare are available for any city in India.
 </p>
 <div className="mt-8 flex flex-wrap gap-3 justify-center">
 <Button href={telLink} variant="primary" withArrow>
 Call {SITE.phone}
 </Button>
 </div>
 </FadeIn>
 </div>
 </div>
 </section>

 <section className="bg-snow py-20 md:py-24 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
 <div className="lg:col-span-4">
 <FadeIn>
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-4">
 City-specific guides
 </div>
 <h2 className="font-display text-[30px] md:text-[38px] leading-[1.1] text-ink mb-5">
 Compare care by city and treatment need.
 </h2>
 <p className="text-[16px] md:text-[17px] leading-[1.7] text-body">
 These guides clarify pickup, distance, and treatment fit for families who are
 deciding whether a Noida residential programme is practical.
 </p>
 </FadeIn>
 </div>
 <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
 {cityGuides.map((guide, i) => (
 <FadeIn key={guide.href} delay={i * 0.03}>
 <Link
 href={guide.href}
 className="group block h-full rounded-card border border-border-light bg-white p-6 transition-all hover:border-teal hover:bg-teal-muted/30"
 >
 <h3 className="font-display text-[20px] leading-tight text-ink group-hover:text-teal transition-colors">
 {guide.label}
 </h3>
 <p className="mt-3 text-[14.5px] leading-[1.6] text-body">
 {guide.note}
 </p>
 </Link>
 </FadeIn>
 ))}
 </div>
 </div>
 </div>
 </section>

 {/* FINAL CTA */}
 <section className="bg-ink text-white relative overflow-hidden">
 <AnimatedBlob />
 <div className="relative max-w-container mx-auto px-5 md:px-6 py-24 md:py-32">
 <div className="max-w-4xl mx-auto text-center">
 <FadeIn>
 <h2 className="font-display text-[clamp(36px,5vw,64px)] leading-[1.05] tracking-[-0.02em] mb-8">
 One Noida facility.
 <span className="block">
 <span className="text-teal-sage">Families from across India.</span>
 </span>
 </h2>
 </FadeIn>
 <FadeIn delay={0.1}>
 <div className="flex flex-wrap gap-3 justify-center">
 <Button href={telLink} variant="white" size="lg" withArrow>
 Call {SITE.phone}
 </Button>
 <Button href={waLink()} variant="ghost" size="lg" className="text-white hover:text-teal-sage">
 WhatsApp Now
 </Button>
 </div>
 </FadeIn>
 </div>
 </div>
 </section>
 </>
 );
}
