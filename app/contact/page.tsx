import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Button } from '@/components/Button';
import { FadeIn } from '@/components/ui/pulse-section';
import { ContactForm } from '@/components/ContactForm';
import { BreadcrumbSchema } from '@/components/SchemaOrg';
import { SITE, telLink, waLink } from '@/lib/site';

const PAGE_URL = '/contact';
const PAGE_TITLE = 'Contact SimranShri | Rehabilitation Centre Noida | 24/7 Admissions';
const PAGE_DESCRIPTION =
 'Contact SimranShri Rehabilitation Centre in Noida for confidential admissions guidance. Call, WhatsApp, or email 24/7. A-46 Sector 92 Noida, Uttar Pradesh 201304.';

export const metadata: Metadata = {
 title: PAGE_TITLE,
 description: PAGE_DESCRIPTION,
 keywords: [
 'contact simranshri',
 'rehab centre contact noida',
 'de-addiction contact delhi ncr',
 'simranshri address',
 'simranshri phone',
 'rehab centre email',
 'simranshri directions',
 ],
 alternates: { canonical: `${SITE.url}${PAGE_URL}` },
};

const breadcrumbItems = [
 { name: 'Home', href: '/' },
 { name: 'Contact', href: PAGE_URL },
];

// Google Maps embed pinned to the SimranShri Rehabilitation Centre listing
// (A-46, Sector 92, Noida). Coordinates match the verified Google Business
// Profile pin and lib/site.ts SITE.geo. Keyless ?q= form so it renders without
// a Maps Embed API key.
const mapEmbedSrc =
 'https://maps.google.com/maps?q=SimranShri%20Rehabilitation%20Centre%2C%20A-46%2C%20Sector%2092%2C%20Noida&ll=28.520886,77.394621&z=17&output=embed';

export default function Page() {
 return (
 <>
 <BreadcrumbSchema items={breadcrumbItems} />

 {/* HERO */}
 <section className="bg-white pt-12 md:pt-16 pb-16 md:pb-20 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <Breadcrumbs items={breadcrumbItems} />

 <div className="max-w-3xl mt-6">
 <FadeIn>
 <div className="inline-flex items-center gap-2 rounded-full border border-teal/20 bg-teal-muted px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-teal mb-7">
 <span className="w-1.5 h-1.5 rounded-full bg-teal" />
 Contact
 </div>
 </FadeIn>
 <FadeIn delay={0.05}>
 <h1 className="font-display text-[clamp(36px,5.5vw,64px)] leading-[1.02] tracking-[-0.02em] text-ink mb-6">
 Contact us — we are available any time, day or night.
 </h1>
 </FadeIn>
 <FadeIn delay={0.1}>
 <p className="text-lg md:text-xl text-body leading-relaxed">
 Our admissions team picks up within minutes. If we miss your call, we call back
 within 15 minutes — guaranteed. Three ways to reach us: phone, WhatsApp, or the
 form below.
 </p>
 </FadeIn>
 </div>
 </div>
 </section>

 {/* 3 PRIMARY CONTACT METHODS */}
 <section className="bg-white pb-16 md:pb-20 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
 <FadeIn>
 <a
 href={telLink}
 className="group h-full rounded-card bg-teal text-white p-8 md:p-10 flex flex-col shadow-[0_4px_16px_rgba(200, 78, 133,0.25)] hover:-translate-y-0.5 transition-all"
 >
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal-sage mb-4">
 Call us
 </div>
 <div className="font-display text-[28px] md:text-[32px] leading-tight mb-3">
 {SITE.phone}
 </div>
 <p className="text-[14.5px] text-white/80 leading-relaxed flex-1">
 24×7 admissions desk. A clinical counsellor answers directly — not a queue.
 </p>
 <div className="mt-6 flex items-center gap-2 text-sm font-medium text-white/90">
 Dial now
 <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden className="transition-transform group-hover:translate-x-1">
 <path d="M5 8H11M11 8L8 5M11 8L8 11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
 </svg>
 </div>
 </a>
 </FadeIn>

 <FadeIn delay={0.05}>
 <a
 href={waLink('Hi, I\u2019d like to speak to SimranShri admissions.')}
 className="group h-full rounded-card bg-white border border-border-light p-8 md:p-10 flex flex-col hover:border-teal hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(200, 78, 133,0.08)] transition-all"
 >
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-4">
 WhatsApp
 </div>
 <div className="font-display text-[28px] md:text-[32px] text-ink leading-tight mb-3">
 Message us
 </div>
 <p className="text-[14.5px] text-body leading-relaxed flex-1">
 Prefer to type? WhatsApp the same number. Useful when calling would be
 overheard.
 </p>
 <div className="mt-6 flex items-center gap-2 text-sm font-medium text-teal">
 Open WhatsApp
 <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden className="transition-transform group-hover:translate-x-1">
 <path d="M5 8H11M11 8L8 5M11 8L8 11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
 </svg>
 </div>
 </a>
 </FadeIn>

 <FadeIn delay={0.1}>
 <a
 href={`mailto:${SITE.email}`}
 className="group h-full rounded-card bg-white border border-border-light p-8 md:p-10 flex flex-col hover:border-teal hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(200, 78, 133,0.08)] transition-all"
 >
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-4">
 Email
 </div>
 <div className="font-display text-[24px] md:text-[28px] text-ink leading-tight mb-3 break-all">
 {SITE.email}
 </div>
 <p className="text-[14.5px] text-body leading-relaxed flex-1">
 For less urgent enquiries, partnerships, or written documentation. Replies
 within one working day.
 </p>
 <div className="mt-6 flex items-center gap-2 text-sm font-medium text-teal">
 Compose
 <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden className="transition-transform group-hover:translate-x-1">
 <path d="M5 8H11M11 8L8 5M11 8L8 11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
 </svg>
 </div>
 </a>
 </FadeIn>
 </div>
 </div>
 </section>

 {/* MAP + ADDRESS SIDE BY SIDE */}
 <section className="bg-snow py-24 md:py-32 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
 <div className="lg:col-span-5">
 <FadeIn>
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-4">
 Our address
 </div>
 <h2 className="font-display text-[36px] md:text-[44px] leading-[1.1] text-ink mb-8">
 A-46, Sector 92 — 45 minutes from central Delhi.
 </h2>

 <dl className="space-y-7">
 <div>
 <dt className="font-mono text-[10px] uppercase tracking-widest text-muted mb-2">
 Full address
 </dt>
 <dd className="font-display text-[20px] text-ink leading-snug">
 SimranShri Rehabilitation Centre
 <br />
 A-46, Sector 92
 <br />
 Noida, Uttar Pradesh 201304
 <br />
 India
 </dd>
 </div>

 <div>
 <dt className="font-mono text-[10px] uppercase tracking-widest text-muted mb-2">
 Hours
 </dt>
 <dd className="text-[15.5px] text-body leading-relaxed">
 <span className="text-ink font-medium">Admissions desk</span> — 24 hours, 7 days
 <br />
 <span className="text-ink font-medium">Office &amp; visits</span> — 9:00 AM to 8:00 PM
 </dd>
 </div>

 <div>
 <dt className="font-mono text-[10px] uppercase tracking-widest text-muted mb-2">
 Getting here
 </dt>
 <dd className="text-[15.5px] text-body leading-relaxed">
 Pickup is coordinated across Delhi NCR as part of admission. If driving: Sector
 92 is accessible via the Noida-Greater Noida Expressway and FNG Expressway.
 Free parking available on-site.
 </dd>
 </div>
 </dl>

 <div className="mt-8 flex flex-wrap gap-3">
 <Button href={telLink} variant="primary" withArrow>
 Call {SITE.phone}
 </Button>
 <a
 href="https://maps.google.com/?q=A-46+Sector+92+Noida"
 target="_blank"
 rel="noreferrer noopener"
 className="inline-flex items-center gap-2 rounded-full border border-border-cool bg-white text-ink px-7 py-3.5 text-base font-medium hover:border-teal hover:text-teal transition-all"
 >
 Open in Google Maps
 </a>
 </div>
 </FadeIn>
 </div>

 <FadeIn delay={0.1} className="lg:col-span-7">
 <div className="relative aspect-[4/3] md:aspect-[16/12] lg:aspect-auto lg:h-full min-h-[400px] rounded-card overflow-hidden border border-border-light bg-white shadow-[0_6px_24px_rgba(17,17,17,0.05)]">
 <iframe
 src={mapEmbedSrc}
 width="100%"
 height="100%"
 style={{ border: 0 }}
 allowFullScreen
 loading="lazy"
 referrerPolicy="no-referrer-when-downgrade"
 title="SimranShri Rehabilitation Centre — Map"
 className="absolute inset-0 w-full h-full"
 />
 </div>
 </FadeIn>
 </div>
 </div>
 </section>

 {/* FORM */}
 <section className="bg-white py-24 md:py-32 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
 <div className="lg:col-span-5">
 <FadeIn>
 <div className="lg:sticky lg:top-28">
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-4">
 Or leave a message
 </div>
 <h2 className="font-display text-[36px] md:text-[44px] leading-[1.1] text-ink mb-6">
 Fill the form. We call back within 15 minutes.
 </h2>
 <p className="text-[17px] md:text-[18px] leading-[1.7] text-body max-w-md">
 Leave your number and a little context. A clinical counsellor — not a sales
 representative — will call back. Confidential by default.
 </p>
 </div>
 </FadeIn>
 </div>
 <div className="lg:col-span-7">
 <FadeIn delay={0.08}>
 <ContactForm source="contact-page" />
 </FadeIn>
 </div>
 </div>
 </div>
 </section>

 {/* EMERGENCY BANNER */}
 <section className="bg-emergency text-white">
 <div className="max-w-container mx-auto px-5 md:px-6 py-14 md:py-16">
 <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
 <div>
 <div className="flex items-center gap-3 mb-3">
 <span className="emergency-dot inline-block w-2.5 h-2.5 rounded-full bg-white" aria-hidden />
 <span className="font-mono text-[11px] uppercase tracking-widest text-white/90">
 clinical emergency or same-day admission?
 </span>
 </div>
 <h2 className="font-display text-[26px] md:text-[32px] leading-[1.15] max-w-2xl">
 Use the emergency pathway instead — bypasses the standard process.
 </h2>
 </div>
 <a
 href="/emergency-admission"
 className="inline-flex shrink-0 items-center gap-2 bg-white text-emergency px-7 py-3.5 rounded-full text-base font-medium hover:-translate-y-0.5 transition-all"
 >
 Emergency admission →
 </a>
 </div>
 </div>
 </section>
 </>
 );
}
