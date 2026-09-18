import type { Metadata } from 'next';
import Image from 'next/image';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Button } from '@/components/Button';
import { FadeIn } from '@/components/ui/pulse-section';
import { AnimatedBlob } from '@/components/ui/animated-blob';
import { BreadcrumbSchema } from '@/components/SchemaOrg';
import { photos } from '@/lib/assets';
import { SITE, telLink, waLink } from '@/lib/site';

const PAGE_URL = '/facilities';
const PAGE_TITLE = 'Facilities at SimranShri | Rehabilitation Centre Noida';
const PAGE_DESCRIPTION =
 'SimranShri Rehabilitation Centre in Noida offers a safe, structured environment with residential rooms, therapy spaces, meditation garden, group therapy hall, and outside specialist consultation rooms. Designed for recovery.';

export const metadata: Metadata = {
 title: PAGE_TITLE,
 description: PAGE_DESCRIPTION,
 keywords: [
 'rehab centre facilities noida',
 'rehabilitation centre rooms',
 'de-addiction centre facilities',
 'rehab outside specialist consultation rooms',
 'therapy spaces rehab',
 'meditation garden rehab',
 'rehab centre tour noida',
 ],
 alternates: { canonical: `${SITE.url}${PAGE_URL}` },
};

const breadcrumbItems = [
 { name: 'Home', href: '/' },
 { name: 'Facilities', href: PAGE_URL },
];

const facilities = [
 {
 tag: 'Private residential rooms',
 title: 'Rooms built for recovery, not hotel comfort.',
 body:
 'Single and shared accommodation options. Natural light, soft textiles, minimal stimulation — the environment is calibrated for early-recovery nervous systems, not luxury. Every room has access to the care coordinator call button and is close to the nursing station.',
 photo: photos.roomTwoBeds,
 },
 {
 tag: 'Group therapy hall',
 title: 'A shared room where the work actually happens.',
 body:
 'Circle-seating hall where daily group therapy, 12-step meetings, and community sessions run. Acoustically considered, naturally lit, large enough for full resident community but intimate enough for small-group CBT work.',
 photo: photos.facilityCounselling,
 },
 {
 tag: 'Psychiatric consultation suite',
 title: 'On-site outside specialist consultation, not a clinic 10 minutes away.',
 body:
 'Private psychiatric and outside specialist consultation rooms. Clinical assessment happens on arrival. Ongoing psychiatrist reviews, supportive care management, and co-occurring condition consultations all run on-site.',
 photo: photos.roomThreeBeds,
 },
 {
 tag: 'Therapy consultation rooms',
 title: 'Rooms designed for one-on-one clinical work.',
 body:
 'Individual counselling rooms for one-on-one therapy, family sessions, and sponsor conversations. Soundproofed for confidentiality. Comfortable — so the patient can focus on the conversation, not the chair.',
 photo: photos.facilityCounselling,
 },
 {
 tag: 'Meditation & yoga space',
 title: 'Holistic practice alongside clinical treatment.',
 body:
 'Dedicated indoor and outdoor spaces for daily yoga, guided meditation, and breathwork. Holistic practices are scheduled alongside therapy — not as an alternative to clinical work, but as a complement that supports sleep, anxiety management, and physical recovery.',
 photo: photos.prayerSession,
 },
 {
 tag: 'Recreation & garden',
 title: 'Space to step outside when the work gets heavy.',
 body:
 'Landscaped outdoor spaces for walks, quiet reflection, and informal peer conversation. Indoor recreation (board games, reading area, TV room with structured viewing) for evenings. Recovery is 24-hour work; rest and informal connection are part of the clinical design.',
 photo: photos.prayerSession,
 },
 {
 tag: 'Shared dining hall',
 title: 'Structured meals, community, nutrition.',
 body:
 'Shared dining hall where all patients eat together at fixed mealtimes. Nutrition is clinically managed — recovering bodies have specific requirements, especially after alcohol or opioid detox. Meals are also a community ritual; eating together matters.',
 photo: photos.roomFiveBeds,
 },
 {
 tag: '24×7 nursing station',
 title: 'A clinical team present, not on-call from elsewhere.',
 body:
 'Staffed round-the-clock nursing station for supportive care administration, vitals monitoring (critical during acute withdrawal), and emergency clinical response. Not a visiting care team — permanent, on-site clinical presence.',
 photo: photos.roomThreeBeds,
 },
];

export default function Page() {
 return (
 <>
 <BreadcrumbSchema items={breadcrumbItems} />

 {/* HERO */}
 <section className="bg-white pt-12 md:pt-16 pb-16 md:pb-20 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <Breadcrumbs items={breadcrumbItems} />

 <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mt-6">
 <div className="lg:col-span-7">
 <FadeIn>
 <div className="inline-flex items-center gap-2 rounded-full border border-teal/20 bg-teal-muted px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-teal mb-7">
 <span className="w-1.5 h-1.5 rounded-full bg-teal" />
 Our Noida Facility
 </div>
 </FadeIn>
 <FadeIn delay={0.05}>
 <h1 className="font-display text-[clamp(36px,5.5vw,64px)] leading-[1.02] tracking-[-0.02em] text-ink mb-6">
 A healing environment designed for recovery.
 </h1>
 </FadeIn>
 <FadeIn delay={0.1}>
 <p className="text-lg md:text-xl text-body leading-relaxed max-w-2xl mb-10">
 Environment matters in early recovery. The rooms, the therapy spaces, the garden,
 the dining hall, the clinical suites — all of it is calibrated to support a
 nervous system working its way back to stable.
 </p>
 </FadeIn>
 <FadeIn delay={0.15}>
 <div className="flex flex-wrap gap-3">
 <Button href={telLink} variant="primary" withArrow>
 Schedule a visit ({SITE.phone})
 </Button>
 <Button href={waLink('Hi, I\u2019d like to schedule a visit to the Noida facility.')} variant="secondary">
 WhatsApp Now
 </Button>
 </div>
 </FadeIn>
 </div>

 <FadeIn delay={0.15} className="lg:col-span-5">
 <div className="relative aspect-[4/5] rounded-card overflow-hidden bg-snow shadow-[0_20px_60px_-15px_rgba(17,17,17,0.15)]">
 <Image
 src={photos.entrance.src}
 alt={photos.entrance.alt}
 fill
 priority
 sizes="(min-width: 1024px) 40vw, 100vw"
 className="absolute inset-0 w-full h-full object-cover"
 />
 <div
 aria-hidden
 className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"
 />
 <div className="absolute bottom-6 left-6 right-6">
 <div className="font-mono text-[10px] uppercase tracking-widest text-white/80 mb-1">
 Sector 92 · Noida
 </div>
 <div className="font-display text-xl md:text-2xl text-white leading-tight">
 A-46, Sector 92
 <br />
 Uttar Pradesh 201304
 </div>
 </div>
 </div>
 </FadeIn>
 </div>
 </div>
 </section>

 {/* ADDRESS & QUICK FACTS */}
 <section className="bg-snow py-16 md:py-20 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-10">
 <FadeIn>
 <div>
 <div className="font-mono text-[10px] uppercase tracking-widest text-teal mb-2">
 Address
 </div>
 <address className="not-italic font-display text-lg text-ink leading-tight">
 A-46, Sector 92
 <br />
 Noida, UP 201304
 </address>
 </div>
 </FadeIn>
 <FadeIn delay={0.05}>
 <div>
 <div className="font-mono text-[10px] uppercase tracking-widest text-teal mb-2">
 Phone
 </div>
 <a href={telLink} className="font-display text-lg text-ink hover:text-teal transition-colors block leading-tight">
 {SITE.phone}
 </a>
 <div className="text-[13px] text-muted mt-1">Admissions 24×7</div>
 </div>
 </FadeIn>
 <FadeIn delay={0.1}>
 <div>
 <div className="font-mono text-[10px] uppercase tracking-widest text-teal mb-2">
 Email
 </div>
 <a href={`mailto:${SITE.email}`} className="font-display text-lg text-ink hover:text-teal transition-colors block leading-tight break-all">
 {SITE.email}
 </a>
 </div>
 </FadeIn>
 <FadeIn delay={0.15}>
 <div>
 <div className="font-mono text-[10px] uppercase tracking-widest text-teal mb-2">
 Accreditation
 </div>
 <div className="font-display text-lg text-ink leading-tight">
 UP Government Health Department
 </div>
 <div className="text-[13px] text-muted mt-1">Government approved</div>
 </div>
 </FadeIn>
 </div>
 </div>
 </section>

 {/* FACILITIES — alternating image/text rows */}
 <section className="bg-white">
 {facilities.map((f, i) => {
 const imageOnRight = i % 2 === 0;
 return (
 <div key={f.title} className="border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6 py-20 md:py-24">
 <FadeIn>
 <article className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
 <div className={`lg:col-span-5 ${imageOnRight ? 'lg:order-1': 'lg:order-2'}`}>
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-4">
 {String(i + 1).padStart(2, '0')} — {f.tag}
 </div>
 <h2 className="font-display text-[28px] md:text-[36px] lg:text-[40px] leading-[1.1] text-ink mb-5">
 {f.title}
 </h2>
 <p className="text-[16px] md:text-[17px] leading-[1.7] text-body max-w-lg">
 {f.body}
 </p>
 </div>
 <div className={`lg:col-span-7 ${imageOnRight ? 'lg:order-2': 'lg:order-1'}`}>
 <div className="relative aspect-[16/10] rounded-card overflow-hidden bg-snow">
 <Image
 src={f.photo.src}
 alt={f.photo.alt}
 fill
 sizes="(min-width: 1024px) 58vw, 100vw"
 className="absolute inset-0 w-full h-full object-cover"
 />
 </div>
 </div>
 </article>
 </FadeIn>
 </div>
 </div>
 );
 })}
 </section>

 {/* VISIT CTA */}
 <section className="bg-ink text-white relative overflow-hidden">
 <AnimatedBlob />
 <div className="relative max-w-container mx-auto px-5 md:px-6 py-24 md:py-32">
 <div className="max-w-4xl mx-auto text-center">
 <FadeIn>
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal-sage mb-6">
 Pre-admission visits are welcomed
 </div>
 </FadeIn>
 <FadeIn delay={0.05}>
 <h2 className="font-display text-[clamp(36px,6vw,64px)] leading-[1.05] tracking-[-0.02em] mb-8">
 Come see it before you decide.
 </h2>
 </FadeIn>
 <FadeIn delay={0.1}>
 <p className="text-[17px] md:text-[19px] leading-[1.7] text-white/75 max-w-2xl mx-auto mb-10">
 Families are welcome to visit the facility before committing to admission. Walk
 through the rooms, meet the clinical team, ask every question. Call to schedule —
 we&rsquo;ll arrange a time that works.
 </p>
 </FadeIn>
 <FadeIn delay={0.15}>
 <div className="flex flex-wrap gap-3 justify-center">
 <Button href={telLink} variant="white" size="lg" withArrow>
 Call {SITE.phone}
 </Button>
 <Button href={waLink('Hi, I\u2019d like to schedule a facility visit.')} variant="ghost" size="lg" className="text-white hover:text-teal-sage">
 WhatsApp Now
 </Button>
 </div>
 </FadeIn>
 <FadeIn delay={0.2}>
 <p className="mt-10 font-mono text-[11px] uppercase tracking-widest text-white/45">
 Confidential · Government approved · 24×7
 </p>
 </FadeIn>
 </div>
 </div>
 </section>
 </>
 );
}
