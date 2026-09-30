import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Button } from '@/components/Button';
import { FadeIn } from '@/components/ui/pulse-section';
import { AnimatedBlob } from '@/components/ui/animated-blob';
import { ContactForm } from '@/components/ContactForm';
import { BreadcrumbSchema } from '@/components/SchemaOrg';
import { photos } from '@/lib/assets';
import { SITE, telLink, waLink } from '@/lib/site';

const PAGE_URL = '/about';
const PAGE_TITLE = 'About SimranShri | Government approved Rehabilitation Centre Noida';
const PAGE_DESCRIPTION =
 'SimranShri Rehabilitation Centre was founded to help families across North India break free from alcohol and drug addiction through love, clinical structure, and compassionate care. 7+ years. more than 2,000 families. Government approved - UP Health Department.';

export const metadata: Metadata = {
 title: PAGE_TITLE,
 description: PAGE_DESCRIPTION,
 keywords: [
 'about simranshri',
 'rehabilitation centre founded noida',
 'geeta tewari simranshri founder',
 'Government approved rehab india',
 'rehabilitation centre history',
 'simranshri philosophy',
 ],
 alternates: { canonical: `${SITE.url}${PAGE_URL}` },
};

const breadcrumbItems = [
 { name: 'Home', href: '/' },
 { name: 'About', href: PAGE_URL },
];

const philosophyStages = [
 {
 label: 'Stage 01',
 title: 'Stabilise',
 body: 'Safely clear the substance from the body under 24/7 psychiatric supervision. withdrawal monitoring with substance-specific protocols. Sleep, nutrition, and vitals restored. The patient arrives physically ready for clinical work.',
 },
 {
 label: 'Stage 02',
 title: 'Rebuild',
 body: 'Engage the patient in structured daily therapy - CBT, motivational interviewing, group sessions, and the 12-step framework. Identify trigger patterns. Build coping alternatives. Rehearse responses to the real-world contexts that sustained the addiction.',
 },
 {
 label: 'Stage 03',
 title: 'Integrate',
 body: 'Bring the family into the clinical work. Address enabling patterns, communication breakdowns, and the home environment. Prepare the patient and family together for post-discharge stability - not as sequential responsibilities, but as one integrated project.',
 },
 {
 label: 'Stage 04',
 title: 'Protect',
 body: 'Continued support after discharge through counselling follow ups, family communication, support group participation, daily routine recommendations, trigger awareness, and clear warning signs to watch for.',
 },
];

const milestones = [
 { year: '2018', label: 'Founded', body: 'SimranShri opens its doors in Sector 92, Noida.' },
 { year: '2019', label: 'First 200 families', body: 'government approval confirmed; family therapy integrated into programme structure.' },
 { year: '2021', label: '1,000 families', body: 'Cross-NCR pickup service formalised; remote family sessions added for distant cities.' },
 { year: '2024', label: 'more than 2,000 families', body: 'Continued counselling guidance and family support strengthened across the patient base.' },
 { year: '2026', label: '7+ years', body: 'Seven years of continuous government approved operation; 10 cities served across North India.' },
];

export default function AboutPage() {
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
 About SimranShri
 </div>
 </FadeIn>

 <FadeIn delay={0.05}>
 <h1 className="font-display text-[clamp(36px,5.5vw,64px)] leading-[1.02] tracking-[-0.02em] text-ink mb-6">
 A rehabilitation centre built on love, clinical structure, and sustained recovery.
 </h1>
 </FadeIn>

 <FadeIn delay={0.1}>
 <p className="text-lg md:text-xl text-body leading-relaxed max-w-2xl mb-10">
 Seven years. More than 2,000 families. One conviction - that addiction is a disease
 that responds to treatment when that treatment is structured, compassionate, and
 sustained.
 </p>
 </FadeIn>

 <FadeIn delay={0.15}>
 <div className="flex flex-wrap gap-3">
 <Button href={telLink} variant="primary" withArrow>
 Call Admissions ({SITE.phone})
 </Button>
 <Button href={waLink('Hi, I\u2019d like to know more about SimranShri.')} variant="secondary">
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
 </div>
 </FadeIn>
 </div>
 </div>
 </section>

 {/* FOUNDING STORY - long-form editorial with drop cap and pull quote */}
 <section className="bg-white py-24 md:py-32 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
 <div className="lg:col-span-4">
 <FadeIn>
 <div className="lg:sticky lg:top-28">
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-4">
 01 - The founding story
 </div>
 <h2 className="font-display text-[36px] md:text-[44px] leading-[1.1] text-ink">
 Built to address the clinical gap we saw in families around us.
 </h2>
 </div>
 </FadeIn>
 </div>

 <div className="lg:col-span-8">
 <FadeIn delay={0.1}>
 <article className="max-w-3xl">
 <p className="text-[19px] md:text-[20px] leading-[1.7] text-body">
 <span className="float-left font-display text-[72px] md:text-[84px] leading-[0.85] text-teal mr-3 mt-1">
 S
 </span>
 imranShri Rehabilitation Centre was founded with a single conviction - that
 addiction is not a moral failure. It is a disease that responds to treatment
 when that treatment is structured, compassionate, and clinically sustained.
 </p>

 <blockquote className="my-12 pl-6 border-l-2 border-teal">
 <p className="font-display text-[26px] md:text-[30px] leading-[1.3] text-ink">
 We opened our doors in Noida in 2018, serving families across Delhi NCR who
 had nowhere credentialed to turn. Seven years later, we have helped more than 2,000 families navigate alcohol addiction, drug dependency, and the
 destructive cycle of substance abuse that tears families apart.
 </p>
 </blockquote>

 <p className="text-[18px] md:text-[19px] leading-[1.7] text-body mt-6">
 Our approach is rooted in the 12-step framework, counselling, structured supervision, psychiatric assessment where applicable,, and a belief that recovery works best when families are
 part of the process - not separated from it. Every patient who enters
 SimranShri receives individualised counselling and residential support built around their
 substance-use pattern, emotional condition, progress, and family context.
 </p>

 <p className="text-[18px] md:text-[19px] leading-[1.7] text-body mt-6">
 We are Government approved by the Uttar Pradesh Government Department as per applicable norms, and we operate with full transparency regarding our clinical team,
 our de-addiction treatment protocols, and our outcomes. The distinction between
 a non-clinical nasha mukti kendra and a credentialed rehabilitation
 facility matters clinically - and we stand on the credentialed side of that
 distinction.
 </p>

 <p className="text-[18px] md:text-[19px] leading-[1.7] text-body mt-6">
 Managing Trustee Ms. Geeta Tewari founded SimranShri with the philosophy:{' '}
 <span className="text-ink font-medium">
 &ldquo;We believe in rehabilitation through love, care, and clinical healing.
 Our focus is the recovery of the whole person - body and spirit - from the
 disease of addiction.&rdquo;
 </span>{' '}
 That philosophy continues to shape every admission, every treatment pathway,
 every discharge conversation.
 </p>
 </article>
 </FadeIn>
 </div>
 </div>
 </div>
 </section>

 {/* 4-STAGE PHILOSOPHY */}
 <section className="bg-snow py-24 md:py-32 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16">
 <div className="lg:col-span-5">
 <FadeIn>
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-4">
 02 - Our treatment philosophy
 </div>
 <h2 className="font-display text-[36px] md:text-[48px] leading-[1.05] text-ink">
 Four clinical stages. One continuous arc.
 </h2>
 </FadeIn>
 </div>
 <div className="lg:col-span-7 lg:pt-6">
 <FadeIn delay={0.08}>
 <p className="text-[17px] md:text-[18px] leading-[1.7] text-body max-w-2xl">
 Recovery is not a single event. It is a sequenced clinical arc - stabilisation,
 rebuilding, family integration, and long-term protection. Each stage is
 evidence-based, and each is required.
 </p>
 </FadeIn>
 </div>
 </div>

 <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
 {philosophyStages.map((stage, i) => (
 <FadeIn key={stage.title} delay={i * 0.06}>
 <article className="h-full rounded-card bg-white border border-border-light p-8 md:p-10">
 <div className="flex items-baseline gap-4 mb-5">
 <span className="font-display text-5xl text-teal leading-none">
 0{i + 1}
 </span>
 <h3 className="font-display text-[24px] md:text-[28px] text-ink leading-tight">
 {stage.title}
 </h3>
 </div>
 <p className="text-[15.5px] leading-[1.65] text-body">{stage.body}</p>
 </article>
 </FadeIn>
 ))}
 </div>
 </div>
 </section>

 {/* MISSION + VISION - split on teal-muted */}
 <section className="bg-teal-muted/40 py-24 md:py-32 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
 <FadeIn>
 <article className="h-full rounded-card bg-white border border-border-light p-10 md:p-14">
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-6">
 Our Mission
 </div>
 <h2 className="font-display text-[28px] md:text-[34px] leading-[1.2] text-ink mb-6">
 To restore lives and families fractured by addiction - through credentialed
 counselling, supervised care, family involvement, and sustained support.
 </h2>
 <p className="text-[15.5px] leading-[1.7] text-body">
 We exist to offer families a calm, structured, and responsible residential environment where counselling, monitoring, routine building, and family communication are treated as central parts of recovery.
 </p>
 </article>
 </FadeIn>

 <FadeIn delay={0.1}>
 <article className="h-full rounded-card bg-white border border-border-light p-10 md:p-14">
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-6">
 Our Vision
 </div>
 <h2 className="font-display text-[28px] md:text-[34px] leading-[1.2] text-ink mb-6">
 A society where addiction is treated as a health condition - not a moral failing
 - and where every family has access to credentialed recovery care.
 </h2>
 <p className="text-[15.5px] leading-[1.7] text-body">
 We believe the stigma around addiction in India is the single biggest barrier to
 families seeking help. Our work is to offer treatment that is honest, respectful,
 and responsible and structured enough that families no longer have to choose between
 local-but-inadequate and credentialed-but-distant care.
 </p>
 </article>
 </FadeIn>
 </div>
 </div>
 </section>

 {/* TEAM LINK */}
 <section className="bg-white py-20 md:py-24 relative overflow-hidden border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <FadeIn>
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
 <div className="lg:col-span-8">
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-4">
 03 - The support team
 </div>
 <h2 className="font-display text-[36px] md:text-[48px] leading-[1.05] text-ink max-w-2xl mb-5">
 Meet the people behind counselling, assessment, and family support.
 </h2>
 <p className="text-[17px] md:text-[18px] leading-[1.7] text-body max-w-2xl">
 The detailed team page includes the founder, counselling team, psychiatric assessment support where applicable, and the newly added profiles for Muskaan Trikha and Shreya Sarkar.
 </p>
 </div>
 <div className="lg:col-span-4 lg:text-right">
 <Button href="/team" variant="primary" withArrow>
 View Full Team
 </Button>
 </div>
 </div>
 </FadeIn>
 </div>
 </section>
 {/* ACCREDITATION - dark band with sidebar title */}
 <section className="bg-ink text-white relative overflow-hidden border-b border-white/10">
 <AnimatedBlob />

 <div className="relative py-24 md:py-32">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <FadeIn>
 <div className="max-w-2xl mb-12">
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal-sage mb-4">
 04 - Accreditation
 </div>
 <h2 className="font-display text-[36px] md:text-[48px] leading-[1.05]">
 Government approved. Transparent about it.
 </h2>
 </div>
 </FadeIn>

 <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
 <FadeIn delay={0.05}>
 <article className="h-full rounded-card border border-white/10 bg-white/[0.03] p-8">
 <div className="font-display text-4xl text-teal-sage leading-none mb-4">01</div>
 <h3 className="font-display text-xl text-white mb-3 leading-tight">
 Government approved centre
 </h3>
 <p className="text-[14.5px] leading-[1.65] text-white/75">
 Approved by the Uttar Pradesh Government Department as per applicable norms. SimranShri follows required admission, documentation, safety, and operational procedures for a responsible counselling and rehabilitation environment.
 </p>
 </article>
 </FadeIn>

 <FadeIn delay={0.1}>
 <article className="h-full rounded-card border border-white/10 bg-white/[0.03] p-8">
 <div className="font-display text-4xl text-teal-sage leading-none mb-4">02</div>
 <h3 className="font-display text-xl text-white mb-3 leading-tight">
 National addiction treatment guidelines
 </h3>
 <p className="text-[14.5px] leading-[1.65] text-white/75">
 Programme protocols align with national addiction treatment guidelines - 
 evidence-based detox, CBT, motivational interviewing, 12-step integration, and
 structured aftercare.
 </p>
 </article>
 </FadeIn>

 <FadeIn delay={0.15}>
 <article className="h-full rounded-card border border-white/10 bg-white/[0.03] p-8">
 <div className="font-display text-4xl text-teal-sage leading-none mb-4">03</div>
 <h3 className="font-display text-xl text-white mb-3 leading-tight">
 Psychiatrist guided assessment
 </h3>
 <p className="text-[14.5px] leading-[1.65] text-white/75">
 clinical supervision is led on-site by a qualified psychiatrist - not a visiting doctor
 on call. Every admission receives a Clinical assessment; every treatment
 plan is psychiatrist-reviewed.
 </p>
 </article>
 </FadeIn>
 </div>
 </div>
 </div>
 </section>

 {/* TIMELINE - editorial milestones */}
 <section className="bg-snow py-24 md:py-32 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <FadeIn>
 <div className="max-w-2xl mb-14">
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-4">
 05 - Seven years of operation
 </div>
 <h2 className="font-display text-[36px] md:text-[48px] leading-[1.05] text-ink">
 Five milestones on a continuous arc.
 </h2>
 </div>
 </FadeIn>

 <ol className="border-t border-border-light">
 {milestones.map((m, i) => (
 <FadeIn key={m.year} delay={i * 0.04}>
 <li className="border-b border-border-light py-7 md:py-9 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10 items-start">
 <div className="md:col-span-2 font-display text-3xl md:text-4xl text-teal leading-none tabular-nums">
 {m.year}
 </div>
 <div className="md:col-span-3 font-mono text-[11px] uppercase tracking-widest text-muted pt-2">
 {m.label}
 </div>
 <div className="md:col-span-7">
 <p className="text-[16px] md:text-[17px] leading-[1.65] text-body">{m.body}</p>
 </div>
 </li>
 </FadeIn>
 ))}
 </ol>
 </div>
 </section>

 {/* SOCIAL RESPONSIBILITY */}
 <section className="bg-white py-24 md:py-32 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
 <div className="lg:col-span-5">
 <FadeIn>
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-4">
 06 - Outreach
 </div>
 <h2 className="font-display text-[36px] md:text-[48px] leading-[1.05] text-ink mb-6">
 Social responsibility and awareness work
 </h2>
 <div className="space-y-5 text-[17px] md:text-[18px] leading-[1.7] text-body">
 <p>
 SimranShri actively participates in awareness and prevention initiatives across educational institutions, community spaces, and corporate environments. These sessions focus on addiction awareness, emotional wellbeing, early intervention, family support, and responsible conversations around substance use.
 </p>
 <p>
 Through school programs, community outreach, and corporate awareness sessions, SimranShri works to reduce stigma and encourage people to seek help before the problem becomes severe.
 </p>
 </div>
 </FadeIn>
 </div>
 <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
 <FadeIn delay={0.05}>
 <article className="rounded-card overflow-hidden border border-border-light bg-snow">
 <div className="relative aspect-[4/5]">
 <Image
 src={photos.vineetSeminar.src}
 alt={photos.vineetSeminar.alt}
 fill
 sizes="(min-width: 1024px) 18vw, 100vw"
 className="object-cover"
 />
 </div>
 <div className="p-5">
 <h3 className="font-display text-xl text-ink">Corporate awareness</h3>
 <p className="mt-2 text-sm leading-relaxed text-body">Awareness session on substance use and early support.</p>
 </div>
 </article>
 </FadeIn>
 {/* TODO: Add real GMB image from school awareness session. */}
 <FadeIn delay={0.1}>
 <article className="rounded-card overflow-hidden border border-border-light bg-snow">
 <div className="aspect-[4/5] bg-teal-muted flex items-center justify-center text-center px-5">
 <span className="font-mono text-[11px] uppercase tracking-widest text-teal">School awareness photo pending</span>
 </div>
 <div className="p-5">
 <h3 className="font-display text-xl text-ink">School programs</h3>
 <p className="mt-2 text-sm leading-relaxed text-body">Prevention conversations for young people and educators.</p>
 </div>
 </article>
 </FadeIn>
 {/* TODO: Add real GMB image from Minda Industries corporate event. */}
 <FadeIn delay={0.15}>
 <article className="rounded-card overflow-hidden border border-border-light bg-snow">
 <div className="aspect-[4/5] bg-teal-muted flex items-center justify-center text-center px-5">
 <span className="font-mono text-[11px] uppercase tracking-widest text-teal">Minda Industries photo pending</span>
 </div>
 <div className="p-5">
 <h3 className="font-display text-xl text-ink">Community outreach</h3>
 <p className="mt-2 text-sm leading-relaxed text-body">Responsible, stigma-free awareness for families and groups.</p>
 </div>
 </article>
 </FadeIn>
 </div>
 </div>
 </div>
 </section>
 {/* CONTACT FORM */}
 <section className="bg-white py-24 md:py-32 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
 <div className="lg:col-span-5">
 <FadeIn>
 <div className="lg:sticky lg:top-28">
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-4">
 06 - Request a callback
 </div>
 <h2 className="font-display text-[36px] md:text-[44px] leading-[1.1] text-ink mb-6">
 Prefer we call you back? Tell us when.
 </h2>
 <p className="text-[17px] md:text-[18px] leading-[1.7] text-body max-w-md">
 Leave your number and context below. Our admissions team will call within 15
 minutes - confidentially, with no pressure. If you&rsquo;d rather call us now,
 the line is staffed 24/7.
 </p>
 </div>
 </FadeIn>
 </div>
 <div className="lg:col-span-7">
 <FadeIn delay={0.08}>
 <ContactForm source="about" />
 </FadeIn>
 </div>
 </div>
 </div>
 </section>

 {/* FINAL CTA */}
 <section className="bg-ink text-white relative overflow-hidden">
 <div
 aria-hidden
 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] rounded-full bg-teal/15 blur-3xl pointer-events-none"
 />
 <div className="relative max-w-container mx-auto px-5 md:px-6 py-28 md:py-36">
 <div className="max-w-4xl mx-auto text-center">
 <FadeIn>
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal-sage mb-6">
 07 - Start the conversation
 </div>
 </FadeIn>

 <FadeIn delay={0.05}>
 <h2 className="font-display text-[clamp(30px,6vw,72px)] leading-[1.05] tracking-[-0.02em] mb-8">
 Seven years of this work.
 <span className="block">
 <span className="text-teal-sage">One call starts yours.</span>
 </span>
 </h2>
 </FadeIn>

 <FadeIn delay={0.1}>
 <p className="text-[17px] md:text-[19px] leading-[1.7] text-white/75 max-w-xl mx-auto mb-10">
 Our admissions team listens first, advises second, and never pressures. Call any
 time - the desk is staffed 24/7.
 </p>
 </FadeIn>

 <FadeIn delay={0.15}>
 <div className="flex flex-wrap gap-3 justify-center items-center">
 <Button href={telLink} variant="white" size="lg" withArrow>
 Call {SITE.phone}
 </Button>
 <Link
 href="/admission-process"
 className="inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-lg font-medium text-white/80 hover:text-white transition-colors"
 >
 How admission works
 </Link>
 </div>
 </FadeIn>

 <FadeIn delay={0.2}>
 <p className="mt-10 font-mono text-[11px] uppercase tracking-widest text-white/45">
 Confidential · Government approved · 24/7
 </p>
 </FadeIn>
 </div>
 </div>
 </section>
 </>
 );
}
