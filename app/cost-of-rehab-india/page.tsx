import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Button } from '@/components/Button';
import { FAQ } from '@/components/FAQ';
import { FadeIn } from '@/components/ui/pulse-section';
import { ContactForm } from '@/components/ContactForm';
import { AnimatedBlob } from '@/components/ui/animated-blob';
import { BreadcrumbSchema, FAQSchema } from '@/components/SchemaOrg';
import { SITE, telLink, waLink } from '@/lib/site';

const PAGE_URL = '/cost-of-rehab-india';
export const metadata: Metadata = {
 title: 'Cost of Rehabilitation in India | SimranShri Rehabilitation Centre',
 description:
 'Transparent framing of what rehabilitation in India actually costs \u2014 what drives variation, what is included, what is not. Residential, outpatient, and aftercare options at SimranShri.',
 keywords: [
 'cost of rehab india',
 'rehabilitation centre fees',
 'rehab cost noida',
 'de-addiction cost',
 'rehab india pricing',
 'inpatient rehab cost',
 ],
 alternates: { canonical: `${SITE.url}${PAGE_URL}` },
};

const breadcrumbs = [
 { name: 'Home', href: '/' },
 { name: 'Cost of Rehabilitation', href: PAGE_URL },
];

const whatYouArePayingFor = [
 {
 title: 'On-site psychiatric leadership',
 body:
 'A qualified psychiatrist on-site \u2014 not a visiting consultant \u2014 is the most expensive and most valuable line item. clinical decisions, supportive care protocols, withdrawal management, and ongoing psychiatric review depend on this presence.',
 },
 {
 title: 'Substance-specific withdrawal monitoring',
 body:
 'clinically supervised alcohol withdrawal monitoring, opioid withdrawal support, slow-support Sedative withdrawal. supportive care, continuous vitals monitoring, and 24×7 nursing staff through the acute withdrawal window.',
 },
 {
 title: 'Daily individual + group therapy',
 body:
 'Qualified psychologists delivering CBT, motivational interviewing, 12-step integration. Daily individual sessions during residential stay; group therapy sessions alongside.',
 },
 {
 title: 'Family therapy integration',
 body:
 'Weekly family sessions with a qualified psychologist throughout the residential stay. For distant families, remote sessions included at no additional cost.',
 },
 {
 title: 'Structured continued aftercare',
 body:
 'Post-discharge outpatient counselling (weekly \u2192 monthly), AA/NA meeting connection, monthly family sessions, follow up counselling guidance, relapse-warning-sign monitoring, guidance on when to seek additional help. A full year of post-treatment structure.',
 },
 {
 title: 'Accommodation, nutrition, holistic supports',
 body:
 'Private or shared residential room, clinically-managed nutrition, yoga and meditation facilities, garden and recreation spaces, 24×7 nursing station, all basic personal-care items.',
 },
];

const whatDrivesCost = [
 {
 label: 'Substance & severity',
 body:
 'Heroin and poly-substance dependency typically require longer residential programmes (60\u2013120+ days) and more intensive clinical monitoring than moderate alcohol dependency (45\u201360 days). Severity is the single biggest cost driver.',
 },
 {
 label: 'Room type',
 body:
 'Private rooms cost more than shared accommodation. Both deliver the same clinical care; the difference is privacy preference and family affordability.',
 },
 {
 label: 'Co-occurring health conditions',
 body:
 'Patients with liver disease, diabetes, or cardiovascular complications require additional specialist coordination and potentially outside-centre consultations. Cost scales with clinical complexity.',
 },
 {
 label: 'Programme duration',
 body:
 '3 to 6 month residential \u2014 duration is the most direct cost variable. Duration is recommended clinically after the assessment, not chosen by the family to hit a price point.',
 },
 {
 label: 'Post-discharge supportive care',
 body:
 'Some aftercare guidances include long-term anti-craving supportive care (sedative substance misuse). care costs are discussed transparently during discharge planning.',
 },
];

const whatIsIncluded = [
 'clinical assessment and ongoing psychiatric review',
 'Substance-specific detox supportive care during the acute phase',
 'Daily individual therapy sessions',
 'Daily group therapy and 12-step meetings',
 'Weekly family therapy sessions (in-person or remote)',
 'Accommodation (private or shared, as chosen)',
 'All meals, clinically-managed nutrition',
 'Yoga, meditation, and recreation facilities',
 '24×7 nursing and care coordination',
 'Discharge planning + clear discharge guidance',
 'continued post-discharge support',
 'Fast-track re-admission if relapse occurs',
];

const whatIsNotIncluded = [
 'Personal toiletries and consumables beyond basic provision',
 'Phone, laptop, or external communication devices',
 'Specialist consultations outside our scope (outside hospital visits)',
 'Long-term anti-craving supportive care post-discharge',
 'Travel costs outside our pickup coverage area',
 'Outside-centre diagnostic tests if clinically indicated',
];

const faqs = [
 {
 q: 'Why doesn\u2019t SimranShri publish a fixed price on the website?',
 a: 'Residential addiction treatment cost depends on real clinical variables \u2014 substance, severity, programme duration, room type, co-occurring health conditions. A fixed published price would either over-charge simpler cases or under-quote complex ones. A clear breakdown is provided in the initial admissions call once the clinical picture is clearer.',
 },
 {
 q: 'What is the typical range for residential rehab in India?',
 a: 'Indian structured private rehabilitation typically ranges from moderate to premium monthly fees depending on room type, substance, and duration. Our admissions counsellor gives an exact quote on the first call after a brief clinical assessment \u2014 no hidden costs, no pressure.',
 },
 {
 q: 'Is aftercare an extra charge?',
 a: 'No. The continued post-discharge support is included in the residential programme fee at SimranShri. It is a core part of our clinical service, not an upsell.',
 },
 {
 q: 'Do you offer outpatient rehab as a cheaper alternative?',
 a: 'Outpatient addiction treatment is available where it is clinically appropriate \u2014 for mild dependency, for patients stepping down from residential, or for family members participating in therapy. It is typically lower-cost than residential. The initial assessment determines whether outpatient is clinically sufficient.',
 },
 {
 q: 'Is rehab covered by health insurance in India?',
 a: 'Some Indian health insurance policies cover addiction treatment partially, particularly where co-occurring health conditions are present. Coverage varies substantially by insurer and policy. Our admissions team helps families understand what documentation to submit; we do not make blanket claims about coverage.',
 },
 {
 q: 'Are payment plans available?',
 a: 'Yes, case-by-case. If cost is a concern, say so on the initial call. We work with families on structured payment timelines where appropriate. Our intention is to help families who need treatment access it \u2014 not to turn them away over timing.',
 },
 {
 q: 'What about free or low-cost options?',
 a: 'Government-run nasha mukti kendras offer low or no-cost admission. Quality varies by state; clinical supervision is often limited. For patients with mild dependency and stable clinical status, they can be a legitimate choice. For severe alcohol, opioid, or poly-substance dependency, the clinical-quality gap is significant.',
 },
 {
 q: 'Does the cost include pickup?',
 a: 'Pickup across Delhi NCR is coordinated as part of admission and priced transparently via our pickup calculator. For cities beyond Delhi NCR, travel cost is discussed during admissions planning. There are no hidden pickup surcharges after admission.',
 },
];

export default function Page() {
 return (
 <>
 <FAQSchema questions={faqs} />
 <BreadcrumbSchema items={breadcrumbs} />

 {/* HERO */}
 <section className="bg-white pt-12 md:pt-16 pb-16 md:pb-20 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <Breadcrumbs items={breadcrumbs} />

 <div className="max-w-3xl mt-6">
 <FadeIn>
 <div className="inline-flex items-center gap-2 rounded-full border border-teal/20 bg-teal-muted px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-teal mb-7">
 <span className="w-1.5 h-1.5 rounded-full bg-teal" />
 Cost of Rehabilitation
 </div>
 </FadeIn>
 <FadeIn delay={0.05}>
 <h1 className="font-display text-[clamp(36px,5.5vw,64px)] leading-[1.02] tracking-[-0.02em] text-ink mb-6">
 Transparent framing — because your family deserves clarity.
 </h1>
 </FadeIn>
 <FadeIn delay={0.1}>
 <p className="text-lg md:text-xl text-body leading-relaxed">
 This page explains what residential rehabilitation actually costs in India, what
 drives variation, what is included in the fee, and what is not. We do not publish
 a fixed number because residential treatment cost depends on real clinical
 variables — but we do not hide anything either.
 </p>
 </FadeIn>
 <FadeIn delay={0.15}>
 <div className="mt-8 flex flex-wrap gap-3">
 <Button href={telLink} variant="primary" withArrow>
 Call for a quote ({SITE.phone})
 </Button>
 <Button href={waLink('Hi, I\u2019d like a cost estimate for rehab.')} variant="secondary">
 WhatsApp Now
 </Button>
 </div>
 </FadeIn>
 </div>
 </div>
 </section>

 {/* WHAT YOU ARE PAYING FOR */}
 <section className="bg-snow py-24 md:py-32 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <div className="max-w-2xl mb-14">
 <FadeIn>
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-4">
 01 — What the fee covers
 </div>
 <h2 className="font-display text-[36px] md:text-[48px] leading-[1.05] text-ink">
 What you are actually paying for.
 </h2>
 </FadeIn>
 <FadeIn delay={0.08}>
 <p className="mt-6 text-[17px] leading-[1.7] text-body max-w-xl">
 Residential rehabilitation fees look large compared to informal nasha mukti
 kendras because the inputs are substantially different. Here is what the
 difference buys.
 </p>
 </FadeIn>
 </div>

 <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
 {whatYouArePayingFor.map((item, i) => (
 <FadeIn key={item.title} delay={i * 0.05}>
 <article className="h-full rounded-card bg-white border border-border-light p-8 md:p-10">
 <div className="flex items-baseline gap-4 mb-4">
 <span className="font-display text-4xl text-teal/25 leading-none">
 0{i + 1}
 </span>
 <h3 className="font-display text-[22px] md:text-[26px] text-ink leading-tight">
 {item.title}
 </h3>
 </div>
 <p className="text-[15.5px] leading-[1.65] text-body">{item.body}</p>
 </article>
 </FadeIn>
 ))}
 </div>
 </div>
 </section>

 {/* WHAT DRIVES COST */}
 <section className="bg-white py-24 md:py-32 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-14">
 <div className="lg:col-span-5">
 <FadeIn>
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-4">
 02 — What drives the variation
 </div>
 <h2 className="font-display text-[36px] md:text-[48px] leading-[1.05] text-ink">
 Five variables explain the spread.
 </h2>
 </FadeIn>
 </div>
 <div className="lg:col-span-7 lg:pt-6">
 <FadeIn delay={0.08}>
 <p className="text-[17px] leading-[1.7] text-body max-w-2xl">
 Residential treatment cost varies materially between patients. The five
 variables below explain nearly all of the spread. An admissions assessment
 identifies where a given patient sits across each.
 </p>
 </FadeIn>
 </div>
 </div>

 <ol className="border-t border-border-light">
 {whatDrivesCost.map((item, i) => (
 <FadeIn key={item.label} delay={i * 0.03}>
 <li className="border-b border-border-light py-7 md:py-9 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10 items-start">
 <div className="md:col-span-1 font-mono text-xs text-muted pt-1.5 shrink-0 w-6 tabular-nums">
 {String(i + 1).padStart(2, '0')}
 </div>
 <div className="md:col-span-4">
 <h3 className="font-display text-[22px] md:text-[24px] text-ink leading-tight">
 {item.label}
 </h3>
 </div>
 <div className="md:col-span-7">
 <p className="text-[15.5px] leading-[1.65] text-body">{item.body}</p>
 </div>
 </li>
 </FadeIn>
 ))}
 </ol>
 </div>
 </section>

 {/* WHAT IS + IS NOT INCLUDED */}
 <section className="bg-snow py-24 md:py-32 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <div className="max-w-2xl mb-14">
 <FadeIn>
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-4">
 03 — Included &amp; excluded
 </div>
 <h2 className="font-display text-[36px] md:text-[48px] leading-[1.05] text-ink">
 Plainly, what is in and what is out.
 </h2>
 </FadeIn>
 </div>

 <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
 <FadeIn>
 <article className="h-full rounded-card bg-teal-muted/40 border border-border-light p-8 md:p-10">
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-5">
 Included in the residential fee
 </div>
 <ul className="space-y-3">
 {whatIsIncluded.map((item) => (
 <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-body">
 <span aria-hidden className="shrink-0 mt-[0.55rem] w-1.5 h-1.5 rounded-full bg-teal" />
 <span>{item}</span>
 </li>
 ))}
 </ul>
 </article>
 </FadeIn>

 <FadeIn delay={0.1}>
 <article className="h-full rounded-card bg-white border border-border-light p-8 md:p-10">
 <div className="font-mono text-[11px] uppercase tracking-widest text-muted mb-5">
 Not included
 </div>
 <ul className="space-y-3">
 {whatIsNotIncluded.map((item) => (
 <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-body">
 <span aria-hidden className="shrink-0 mt-[0.55rem] w-1.5 h-1.5 rounded-full bg-muted" />
 <span>{item}</span>
 </li>
 ))}
 </ul>
 </article>
 </FadeIn>
 </div>
 </div>
 </section>

 {/* COST-HONEST BANNER */}
 <section className="bg-teal-muted/50 py-14 md:py-16 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <div className="max-w-3xl mx-auto text-center">
 <FadeIn>
 <h2 className="font-display text-[24px] md:text-[30px] leading-[1.2] text-ink">
 If cost is a concern — say so on the call.
 </h2>
 <p className="mt-4 text-[15px] md:text-[16px] leading-[1.7] text-body">
 We work with families on payment timelines where appropriate. Our intention is
 to help families who need treatment access it — not turn them away over
 timing. Call us honestly.
 </p>
 </FadeIn>
 </div>
 </div>
 </section>

 {/* FAQ */}
 <section className="bg-white py-24 md:py-32 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
 <div className="lg:col-span-5">
 <div className="lg:sticky lg:top-28">
 <FadeIn>
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-4">
 04 — Cost questions
 </div>
 <h2 className="font-display text-[36px] md:text-[48px] leading-[1.05] text-ink mb-6">
 Honest answers on the cost conversation.
 </h2>
 <p className="text-[17px] md:text-[18px] leading-[1.7] text-body mb-8 max-w-md">
 If your question isn&rsquo;t listed, call us. Our admissions team talks about
 cost openly, without pressure.
 </p>
 </FadeIn>
 <FadeIn delay={0.1}>
 <Button href={telLink} variant="primary" withArrow>
 Call {SITE.phone}
 </Button>
 </FadeIn>
 </div>
 </div>
 <div className="lg:col-span-7">
 <FadeIn delay={0.1}>
 <FAQ questions={faqs} />
 </FadeIn>
 </div>
 </div>
 </div>
 </section>

 {/* CONTACT FORM */}
 <section className="bg-snow py-24 md:py-32 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
 <div className="lg:col-span-5">
 <FadeIn>
 <div className="lg:sticky lg:top-28">
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-4">
 05 — Request a quote
 </div>
 <h2 className="font-display text-[36px] md:text-[44px] leading-[1.1] text-ink mb-6">
 Tell us the situation. We&rsquo;ll give you a real number.
 </h2>
 <p className="text-[17px] md:text-[18px] leading-[1.7] text-body max-w-md">
 Our admissions counsellor calls back within 15 minutes with a transparent
 quote based on the clinical assessment — not a menu-price number.
 </p>
 </div>
 </FadeIn>
 </div>
 <div className="lg:col-span-7">
 <FadeIn delay={0.08}>
 <ContactForm source="cost-of-rehab-india" />
 </FadeIn>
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
 No hidden costs.
 <span className="block">
 <span className="text-teal-sage">No menu pricing. Real numbers.</span>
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
