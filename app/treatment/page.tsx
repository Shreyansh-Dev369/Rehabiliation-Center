import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Button } from '@/components/Button';
import { FadeIn } from '@/components/ui/pulse-section';
import { AnimatedBlob } from '@/components/ui/animated-blob';
import { BreadcrumbSchema } from '@/components/SchemaOrg';
import { SITE, telLink, waLink } from '@/lib/site';

const PAGE_URL = '/treatment';
export const metadata: Metadata = {
 title: 'Treatment Programmes | SimranShri Rehabilitation Centre Noida',
 description:
 'Every treatment programme offered at SimranShri Rehabilitation Centre \u2014 alcohol, drug, opioid, cocaine, prescription, poly-substance, tobacco, detox, family therapy, counselling, aftercare, 12-step, withdrawal, inpatient, and nasha mukti kendra.',
 keywords: [
 'addiction treatment programmes india',
 'rehabilitation centre services',
 'de-addiction treatment list',
 'alcohol drug rehab noida',
 'simranshri programmes',
 ],
 alternates: { canonical: `${SITE.url}${PAGE_URL}` },
};

const breadcrumbs = [
 { name: 'Home', href: '/' },
 { name: 'Treatment', href: PAGE_URL },
];

type ServiceItem = { slug: string; label: string; line: string };

const groups: { heading: string; tag: string; items: ServiceItem[] }[] = [
 {
 tag: 'By substance',
 heading: 'Substance-specific treatment programmes.',
 items: [
 { slug: 'alcohol-addiction-treatment', label: 'Alcohol Addiction', line: 'clinically supervised withdrawal support, residential rehab, family therapy, continued aftercare.' },
 { slug: 'drug-addiction-treatment', label: 'Drug Addiction', line: 'Multi-substance treatment pathway with substance-specific clinical protocols.' },
 { slug: 'heroin-smack-addiction-treatment', label: 'Heroin & Smack', line: 'opioid withdrawal support, residential programme, extended aftercare.' },
 { slug: 'cocaine-addiction-treatment', label: 'Cocaine', line: 'Stimulant-specific clinical protocol, CBT + contingency management, continued arc.' },
 { slug: 'opioid-addiction-treatment', label: 'Opioid Dependency', line: 'Heroin, opioid or sedative misuse, prescription opioids \u2014 psychiatrist-led pharmacotherapy.' },
 { slug: 'prescription-drug-addiction', label: 'Prescription Drugs', line: 'sedative substances, Z-drugs \u2014 gradual supervised support.' },
 { slug: 'poly-substance-addiction', label: 'Poly-Substance', line: 'Sequenced multi-protocol detox for mixed alcohol/drug dependency.' },
 { slug: 'tobacco-addiction-treatment', label: 'Tobacco & Nicotine', line: 'Cessation programme \u2014 NRT, behavioural counselling, structured aftercare.' },
 ],
 },
 {
 tag: 'By service',
 heading: 'Clinical services and programme components.',
 items: [
 { slug: 'detox-program-india', label: 'withdrawal monitoring Program', line: 'Psychiatrist-led, 24×7 monitored withdrawal management across substance types.' },
 { slug: 'withdrawal-management', label: 'Withdrawal Management', line: 'Substance-specific withdrawal protocols under continuous clinical supervision.' },
 { slug: 'inpatient-rehabilitation', label: 'Inpatient Rehabilitation', line: 'Full residential addiction treatment \u2014 detox, therapy, family work, aftercare.' },
 { slug: 'de-addiction-counselling', label: 'De-Addiction Counselling', line: 'Individual + group counselling using CBT, MI, DBT, and 12-step integration.' },
 { slug: 'family-therapy-addiction-india', label: 'Family Therapy', line: 'Structured weekly sessions addressing the relational patterns around addiction.' },
 { slug: '12-step-program', label: '12-Step Program', line: 'AA and NA integration during residential and through continued aftercare.' },
 { slug: 'relapse-prevention-aftercare-india', label: 'Relapse Prevention & Aftercare', line: 'continued structured post-discharge programme with guidance on when to seek additional help.' },
 { slug: 'nasha-mukti-kendra-noida', label: 'Nasha Mukti Kendra Noida', line: 'Government approved nasha mukti kendra with psychiatrist-led clinical supervision.' },
 ],
 },
];

const localGuides = [
 {
 label: 'Alcohol rehab in Noida',
 href: '/alcohol-rehab-in-noida',
 note: 'For families comparing alcohol treatment close to the Sector 92 facility.',
 },
 {
 label: 'Drug rehab in Delhi NCR',
 href: '/drug-rehab-in-delhi-ncr',
 note: 'For NCR families weighing privacy, pickup, and residential separation.',
 },
 {
 label: 'Detox centre in Noida',
 href: '/detox-centre-in-noida',
 note: 'For clinically supervised withdrawal planning near the facility.',
 },
 {
 label: 'Nasha mukti kendra in Delhi NCR',
 href: '/nasha-mukti-kendra-in-delhi-ncr',
 note: 'For families looking for a clinical nasha mukti pathway across NCR.',
 },
 {
 label: 'De-addiction centre in Noida',
 href: '/de-addiction-centre-in-noida',
 note: 'For local families comparing structured addiction care.',
 },
 {
 label: 'Family therapy in Delhi',
 href: '/family-therapy-for-addiction-in-delhi',
 note: 'For relatives who need support alongside the patient’s treatment.',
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
 Treatment programmes
 </div>
 </FadeIn>
 <FadeIn delay={0.05}>
 <h1 className="font-display text-[clamp(36px,5.5vw,64px)] leading-[1.02] tracking-[-0.02em] text-ink mb-6">
 Every programme we offer — in one place.
 </h1>
 </FadeIn>
 <FadeIn delay={0.1}>
 <p className="text-lg md:text-xl text-body leading-relaxed">
 Browse by substance or by clinical service. Every programme below follows the same
 evidence-based approach: psychiatrist-led clinical supervision, structured therapy,
 family integration, and continued aftercare.
 </p>
 </FadeIn>
 <FadeIn delay={0.15}>
 <div className="mt-8 flex flex-wrap gap-3">
 <Button href={telLink} variant="primary" withArrow>
 Call Admissions ({SITE.phone})
 </Button>
 <Button href={waLink('Hi, I\u2019d like to discuss which treatment programme is right for my family.')} variant="secondary">
 WhatsApp Now
 </Button>
 </div>
 </FadeIn>
 </div>
 </div>
 </section>

 {groups.map((group, groupIdx) => (
 <section
 key={group.tag}
 className={`${groupIdx === 0 ? 'bg-snow': 'bg-white'} py-20 md:py-28 border-b border-border-light`}
 >
 <div className="max-w-container mx-auto px-5 md:px-6">
 <div className="max-w-2xl mb-12 md:mb-14">
 <FadeIn>
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-4">
 0{groupIdx + 1} — {group.tag}
 </div>
 <h2 className="font-display text-[32px] md:text-[42px] leading-[1.1] text-ink">
 {group.heading}
 </h2>
 </FadeIn>
 </div>

 <ol className="border-t border-border-light">
 {group.items.map((item, i) => (
 <FadeIn key={item.slug} delay={i * 0.03}>
 <li className="border-b border-border-light">
 <Link
 href={`/${item.slug}`}
 className="group block py-7 md:py-9 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10 items-start hover:bg-snow/40 transition-colors"
 >
 <div className="md:col-span-4 flex gap-5">
 <span className="font-mono text-xs text-muted pt-1.5 shrink-0 w-6 tabular-nums">
 {String(i + 1).padStart(2, '0')}
 </span>
 <h3 className="font-display text-[22px] md:text-[26px] text-ink leading-tight group-hover:text-teal transition-colors">
 {item.label}
 </h3>
 </div>
 <div className="md:col-span-7 md:pt-2">
 <p className="text-[15.5px] md:text-[16px] leading-[1.65] text-body">
 {item.line}
 </p>
 </div>
 <div className="md:col-span-1 md:pt-2 flex md:justify-end">
 <svg
 width="18"
 height="18"
 viewBox="0 0 16 16"
 fill="none"
 aria-hidden
 className="text-muted group-hover:text-teal transition-all -translate-x-1 group-hover:translate-x-0"
 >
 <path d="M5 8H11M11 8L8 5M11 8L8 11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
 </svg>
 </div>
 </Link>
 </li>
 </FadeIn>
 ))}
 </ol>
 </div>
 </section>
 ))}

 <section className="bg-snow py-20 md:py-24 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
 <div className="lg:col-span-4">
 <FadeIn>
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-4">
 Local treatment guides
 </div>
 <h2 className="font-display text-[30px] md:text-[38px] leading-[1.1] text-ink mb-5">
 Useful next reads by location and need.
 </h2>
 <p className="text-[16px] md:text-[17px] leading-[1.7] text-body">
 These are not separate facilities. They explain how families from nearby cities
 usually plan admission into the Noida centre.
 </p>
 </FadeIn>
 </div>
 <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
 {localGuides.map((guide, i) => (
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
 Not sure which programme fits?
 <span className="block">
 <span className="text-teal-sage">One call gives you clarity.</span>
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
