import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Button } from '@/components/Button';
import { FAQ } from '@/components/FAQ';
import { FadeIn } from '@/components/ui/pulse-section';
import { AnimatedBlob } from '@/components/ui/animated-blob';
import { ContactForm } from '@/components/ContactForm';
import { BreadcrumbSchema, FAQSchema } from '@/components/SchemaOrg';
import { SITE, telLink, waLink } from '@/lib/site';

const PAGE_URL = '/admission-process';
const PAGE_TITLE = 'Admission Process | SimranShri Rehabilitation Centre Noida';
const PAGE_DESCRIPTION =
 'How to admit a loved one to SimranShri Rehabilitation Centre. Confidential, structured, and guided admissions for alcohol and drug addiction treatment in Noida and Delhi NCR. 24–48 hour admission window.';

export const metadata: Metadata = {
 title: PAGE_TITLE,
 description: PAGE_DESCRIPTION,
 keywords: [
 'rehab admission process',
 'de-addiction admission noida',
 'how to admit to rehab',
 'rehab admission delhi ncr',
 'admission to nasha mukti kendra',
 'rehab intake process',
 ],
 alternates: { canonical: `${SITE.url}${PAGE_URL}` },
};

const breadcrumbItems = [
 { name: 'Home', href: '/' },
 { name: 'Admission Process', href: PAGE_URL },
];

const steps = [
 {
 title: 'One confidential call',
 body: 'You call the admissions desk at any hour — day or night. The counsellor who answers listens first. They gather basic context: the substance pattern, how long it has been going on, the urgency from your perspective, the patient\u2019s current current condition, whether they are willing to admit voluntarily. The call is assessment, not sales.',
 detail: 'Typical call length: 15–30 minutes. No pressure, no fees, no commitment.',
 },
 {
 title: 'Clinical assessment',
 body: 'Either by phone or in person, a qualified clinical team member conducts a full assessment — substance use history, withdrawal risk, co-occurring health conditions, psychiatric history, family context. The assessment determines which treatment pathway is clinically appropriate: inpatient, outpatient, or detox-first.',
 detail: 'Typical duration: 45–60 minutes. Confidential. Produces the individualised treatment plan.',
 },
 {
 title: 'Planned admission',
 body: 'Our counsellors coordinate the practical logistics: pickup from your city, what the patient should bring, what the family should prepare at home, how communication will work during treatment, what Day 1 looks like, what the discharge timeline is expected to be. Admission itself is usually within 24–48 hours of the assessment.',
 detail: 'Includes pickup across Delhi NCR · family orientation · Day-1 walkthrough.',
 },
 {
 title: 'Structured recovery begins',
 body: 'On Day 1 the patient arrives, receives a full clinical assessment on-site, meets the care coordinator, is introduced to the facility and the daily programme, and begins the stabilisation phase. The clinical team runs 24×7 during the acute window. Family members receive a first update within 24 hours.',
 detail: 'withdrawal monitoring begins. Therapy introduced in structured stages. Family sessions scheduled.',
 },
];

const dayOne = [
 { time: '07:00', label: 'Arrival & admission paperwork', body: 'Patient is received by the care coordinator. Family completes admission documentation. Valuables catalogued and secured.' },
 { time: '08:00', label: 'Full clinical assessment', body: 'On-site psychiatrist conducts the Clinical assessment. Vitals, bloodwork, toxicology, withdrawal-risk scoring. supportive care protocol planned.' },
 { time: '10:00', label: 'Room orientation & facility tour', body: 'Patient shown their room, common areas, therapy spaces. Daily schedule introduced. Emergency protocols explained.' },
 { time: '12:00', label: 'First meal & supportive care initiation', body: 'Structured meal with the resident community. Withdrawal supportive care begins where clinically indicated. Initial sleep protocol discussed.' },
 { time: '14:00', label: 'Intake counselling session', body: 'First one-on-one with the assigned psychologist. Initial trigger mapping. Treatment plan reviewed with patient.' },
 { time: '17:00', label: 'Rest & adjustment', body: 'Downtime. Patients generally find Day 1 emotionally heavy; rest is protected by protocol.' },
 { time: '19:00', label: 'Evening meal & group introduction', body: 'Shared meal. Patient introduced to the resident community in a light, structured session. No pressure to share beyond comfort.' },
 { time: '20:30', label: 'First family update call', body: 'Care coordinator calls the family with a Day-1 update: clinical status, admission complete, next family session scheduled.' },
];

const bring = [
 '3–5 sets of comfortable clothing (cotton preferred)',
 'Toiletries (toothbrush, basic personal care)',
 'Any prescription supportive care with labels + prescriptions',
 'care records, recent test reports if available',
 'List of contacts in case of emergency',
 'Copy of government ID (Aadhaar, passport, PAN)',
 'Small amount of cash for incidental expenses',
 'Comfortable footwear',
];

const dontBring = [
 'Alcohol, drugs, or any substances',
 'Sharp objects (razors, nail clippers — provided on-site)',
 'Mobile phone (structured phone access is scheduled)',
 'Laptops or tablets (during acute phase)',
 'Unstarted supportive care',
 'Valuables or expensive jewellery',
 'Food items (nutrition is clinically managed)',
 'Outside visitors or visitor gifts on Day 1',
];

const communication = [
 {
 title: 'Daily family updates',
 body: 'The care coordinator calls your primary family contact daily for the first week, then weekly thereafter. Updates cover clinical status, treatment engagement, and any concerns.',
 },
 {
 title: 'Scheduled patient calls',
 body: 'Patient phone access is structured — typically 15-minute calls with family, scheduled daily after the first week. Calls are not monitored but happen at designated times.',
 },
 {
 title: 'Weekly family therapy sessions',
 body: 'Structured family therapy sessions run weekly throughout the inpatient stay. In-person for nearby families (Delhi NCR, Ghaziabad, Faridabad), remote for distant cities.',
 },
 {
 title: 'Scheduled visits',
 body: 'Family visits are scheduled at treatment milestones — typically end of week 2, week 4, and around discharge. Visits happen during structured hours to protect the treatment environment.',
 },
];

const durationOptions = [
 { label: '3 to 6 month', duration: 'short', body: 'Appropriate for mild dependency, early-stage intervention, or stepping down from a longer programme. Generally paired with intensive outpatient aftercare.' },
 { label: '45-day', duration: 'standard', body: 'The most common residential length for alcohol addiction. Covers detox, initial therapy phase, and early family integration. Suitable for moderate dependency.' },
 { label: '60-day', duration: 'extended', body: 'Standard for drug dependency, poly-substance addiction, or patients with failed outpatient attempts. Full therapy arc plus family integration plus discharge planning.' },
 { label: '90–120 day', duration: 'long', body: 'For severe dependency, long-term use, co-occurring clinical complexity, or where the home environment requires significant restructuring before discharge.' },
];

const faqs = [
 {
 q: 'How quickly can admission happen?',
 a: 'Planned admissions typically happen within 24–48 hours after the initial confidential call and clinical assessment. Emergency admissions are facilitated same-day, including pickup coordination across Delhi NCR. Our admissions desk is staffed 24×7.',
 },
 {
 q: 'What happens on the first call?',
 a: 'The first call is a structured clinical conversation, typically 15–30 minutes. The counsellor gathers context: substance pattern, urgency, health history, family situation, willingness to admit. There is no pressure, no fee, no commitment — the call itself is the first clinical step.',
 },
 {
 q: 'Does the patient have to agree to come?',
 a: 'For planned admissions, yes — voluntary admission is the standard. For patients resistant to treatment, our counsellors coach families through structured intervention approaches, communication strategies, and identifying the right clinical moment to initiate admission. We work with families facing exactly this challenge daily.',
 },
 {
 q: 'What documents are needed for admission?',
 a: 'Copy of government ID (Aadhaar, passport, or PAN), any existing care records or prescriptions, and basic contact information for the primary family member. Full admission paperwork is completed at the facility on Day 1.',
 },
 {
 q: 'Can family visit on Day 1?',
 a: 'Families generally accompany the patient at admission (especially for pickup arrangements) but do not stay through the Day-1 clinical procedures. The first formal family session is typically scheduled for the end of week 1 or early week 2, once the patient is clinically stabilised.',
 },
 {
 q: 'Is the patient allowed a mobile phone?',
 a: 'Phone access is restricted during the acute phase (typically weeks 1–2) to protect the clinical environment and reduce trigger exposure. Daily scheduled family calls are arranged by the care coordinator from the first week. Phone access is reintroduced in structured stages as treatment progresses.',
 },
 {
 q: 'Can admission happen late at night or on weekends?',
 a: 'Yes. Our admissions desk operates 24×7. Night and weekend admissions happen regularly — both planned and emergency. The pickup team, care team, and admissions counsellors are all on-call around the clock.',
 },
 {
 q: 'Is the admission process confidential?',
 a: 'Yes. Every inquiry, assessment, admission record, and clinical conversation is strictly confidential. Patient and family information is never shared outside the clinical team without explicit written consent.',
 },
];

export default function Page() {
 return (
 <>
 <FAQSchema questions={faqs} />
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
 Admission Process
 </div>
 </FadeIn>
 <FadeIn delay={0.05}>
 <h1 className="font-display text-[clamp(36px,5.5vw,64px)] leading-[1.02] tracking-[-0.02em] text-ink mb-6">
 How admission works — clear, private, and guided at every step.
 </h1>
 </FadeIn>
 <FadeIn delay={0.1}>
 <p className="text-lg md:text-xl text-body leading-relaxed max-w-2xl mb-10">
 Families call us from exactly one place: the moment home management has stopped
 working. What follows is not a sales process. It is a clinical pathway that
 begins with listening — and ends with a stabilised patient in structured treatment.
 </p>
 </FadeIn>
 <FadeIn delay={0.15}>
 <div className="flex flex-wrap gap-3">
 <Button href={telLink} variant="primary" withArrow>
 Call Admissions ({SITE.phone})
 </Button>
 <Button href="/emergency-admission" variant="emergency" withEmergencyDot>
 Emergency Admission
 </Button>
 </div>
 </FadeIn>
 </div>

 <FadeIn delay={0.15} className="lg:col-span-5">
 <div className="relative aspect-[4/5] rounded-card overflow-hidden bg-snow shadow-[0_20px_60px_-15px_rgba(17,17,17,0.15)]">
 {/* eslint-disable-next-line @next/next/no-img-element */}
 <img
 src="/facility/counselling-session.png"
 alt="A calm clinical environment for the admission process"
 className="absolute inset-0 w-full h-full object-cover"
 />
 <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
 </div>
 </FadeIn>
 </div>
 </div>
 </section>

 {/* 4-STEP PROCESS — vertical timeline with left-sticky intro */}
 <section className="bg-white py-24 md:py-32 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
 <div className="lg:col-span-5">
 <div className="lg:sticky lg:top-28">
 <FadeIn>
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-4">
 01 — The four-step pathway
 </div>
 <h2 className="font-display text-[36px] md:text-[48px] leading-[1.05] text-ink mb-6">
 Four clinical steps. 24–48 hours start to admission.
 </h2>
 <p className="text-[17px] md:text-[18px] leading-[1.7] text-body mb-8">
 From the first confidential call to the patient physically arriving at our Sector
 92 facility, the typical arc runs 24–48 hours. Emergency admissions are faster.
 </p>
 <div className="flex flex-wrap gap-3">
 <Button href={telLink} variant="primary" withArrow>
 Start the Process
 </Button>
 </div>
 </FadeIn>
 </div>
 </div>

 <div className="lg:col-span-7 relative">
 <div
 aria-hidden
 className="absolute left-[27px] top-6 bottom-6 w-px bg-gradient-to-b from-teal/40 via-teal/20 to-transparent"
 />
 <ol className="space-y-12 md:space-y-16 relative">
 {steps.map((step, i) => (
 <FadeIn key={step.title} delay={i * 0.06}>
 <li className="relative pl-20">
 <div className="absolute left-0 top-0 w-14 h-14 rounded-full bg-white border border-teal/20 shadow-[0_4px_20px_rgba(200, 78, 133,0.15)] flex items-center justify-center">
 <span className="font-display text-xl text-teal">
 {String(i + 1).padStart(2, '0')}
 </span>
 </div>
 <h3 className="font-display text-[26px] md:text-[28px] text-ink leading-tight mb-3">
 {step.title}
 </h3>
 <p className="text-body leading-relaxed text-[15.5px] max-w-xl mb-4">
 {step.body}
 </p>
 <p className="font-mono text-[11px] uppercase tracking-widest text-teal">
 {step.detail}
 </p>
 </li>
 </FadeIn>
 ))}
 </ol>
 </div>
 </div>
 </section>

 {/* DAY 1 — hour-by-hour timeline on snow */}
 <section className="bg-snow py-24 md:py-32 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <div className="max-w-2xl mb-14">
 <FadeIn>
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-4">
 02 — What Day 1 actually looks like
 </div>
 <h2 className="font-display text-[36px] md:text-[48px] leading-[1.05] text-ink">
 A typical first day at SimranShri, hour by hour.
 </h2>
 </FadeIn>
 </div>

 <ol className="border-t border-border-cool">
 {dayOne.map((item, i) => (
 <FadeIn key={item.time} delay={i * 0.03}>
 <li className="border-b border-border-cool py-6 md:py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10 items-start">
 <div className="md:col-span-2 font-display text-3xl md:text-4xl text-teal leading-none tabular-nums">
 {item.time}
 </div>
 <div className="md:col-span-4">
 <h3 className="font-display text-[20px] md:text-[22px] text-ink leading-tight">
 {item.label}
 </h3>
 </div>
 <div className="md:col-span-6">
 <p className="text-[15.5px] leading-[1.65] text-body">{item.body}</p>
 </div>
 </li>
 </FadeIn>
 ))}
 </ol>
 </div>
 </section>

 {/* WHAT TO BRING — 2 columns, light/contrast */}
 <section className="bg-white py-24 md:py-32 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <div className="max-w-2xl mb-14">
 <FadeIn>
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-4">
 03 — What to pack
 </div>
 <h2 className="font-display text-[36px] md:text-[48px] leading-[1.05] text-ink">
 What to bring — and what to leave at home.
 </h2>
 </FadeIn>
 </div>

 <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
 <FadeIn>
 <article className="h-full rounded-card bg-teal-muted/40 border border-border-light p-8 md:p-10">
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-5">
 Bring
 </div>
 <ul className="space-y-3">
 {bring.map((item) => (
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
 Leave at home
 </div>
 <ul className="space-y-3">
 {dontBring.map((item) => (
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

 {/* COMMUNICATION — 4 cards */}
 <section className="bg-snow py-24 md:py-32 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-14">
 <div className="lg:col-span-5">
 <FadeIn>
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-4">
 04 — Staying in touch
 </div>
 <h2 className="font-display text-[36px] md:text-[48px] leading-[1.05] text-ink">
 How families stay connected during treatment.
 </h2>
 </FadeIn>
 </div>
 <div className="lg:col-span-7 lg:pt-6">
 <FadeIn delay={0.08}>
 <p className="text-[17px] md:text-[18px] leading-[1.7] text-body max-w-2xl">
 Phone restrictions during the acute phase are a clinical decision, not a policy
 of distance. Structured communication protocols keep families informed and
 involved throughout treatment.
 </p>
 </FadeIn>
 </div>
 </div>

 <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
 {communication.map((c, i) => (
 <FadeIn key={c.title} delay={i * 0.06}>
 <article className="h-full rounded-card bg-white border border-border-light p-8 md:p-10">
 <h3 className="font-display text-[22px] text-ink mb-3">{c.title}</h3>
 <p className="text-[15.5px] leading-[1.65] text-body">{c.body}</p>
 </article>
 </FadeIn>
 ))}
 </div>
 </div>
 </section>

 {/* LENGTH OF TREATMENT — editorial list */}
 <section className="bg-white py-24 md:py-32 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <div className="max-w-2xl mb-14">
 <FadeIn>
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-4">
 05 — How long does treatment take
 </div>
 <h2 className="font-display text-[36px] md:text-[48px] leading-[1.05] text-ink">
 3 to 6 months — how the duration is decided.
 </h2>
 </FadeIn>
 <FadeIn delay={0.08}>
 <p className="mt-6 text-[17px] leading-[1.7] text-body">
 Duration is a clinical decision made during the admission assessment — not a
 pricing bracket chosen by the family. The framework below is how we think about it.
 </p>
 </FadeIn>
 </div>

 <ol className="border-t border-border-light">
 {durationOptions.map((d, i) => (
 <FadeIn key={d.label} delay={i * 0.04}>
 <li className="border-b border-border-light py-8 md:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10 items-start">
 <div className="md:col-span-3 font-display text-3xl md:text-4xl text-teal leading-none">
 {d.label}
 </div>
 <div className="md:col-span-3 font-mono text-[11px] uppercase tracking-widest text-muted pt-2">
 {d.duration}
 </div>
 <div className="md:col-span-6">
 <p className="text-[15.5px] md:text-[16px] leading-[1.65] text-body">{d.body}</p>
 </div>
 </li>
 </FadeIn>
 ))}
 </ol>
 </div>
 </section>

 {/* CONTACT FORM */}
 <section className="bg-teal-muted/40 py-24 md:py-32 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
 <div className="lg:col-span-5">
 <FadeIn>
 <div className="lg:sticky lg:top-28">
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-4">
 Start the process
 </div>
 <h2 className="font-display text-[36px] md:text-[44px] leading-[1.1] text-ink mb-6">
 Leave your number. We call within 15 minutes.
 </h2>
 <p className="text-[17px] md:text-[18px] leading-[1.7] text-body max-w-md">
 Tell us who you are, who needs help, and how soon. Our admissions counsellor
 calls back within 15 minutes — confidentially, no sales pressure.
 </p>
 </div>
 </FadeIn>
 </div>
 <div className="lg:col-span-7">
 <FadeIn delay={0.08}>
 <ContactForm source="admission-process" />
 </FadeIn>
 </div>
 </div>
 </div>
 </section>

 {/* EMERGENCY CALLOUT — red band */}
 <section className="bg-emergency text-white">
 <div className="max-w-container mx-auto px-5 md:px-6 py-14 md:py-16">
 <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
 <div className="flex-1">
 <div className="flex items-center gap-3 mb-3">
 <span className="emergency-dot inline-block w-2.5 h-2.5 rounded-full bg-white" aria-hidden />
 <span className="font-mono text-[11px] uppercase tracking-widest text-white/90">
 Need same-day admission?
 </span>
 </div>
 <h2 className="font-display text-[26px] md:text-[32px] leading-[1.15] max-w-2xl">
 For clinical emergencies or immediate admissions, skip the standard pathway.
 </h2>
 </div>
 <Link
 href="/emergency-admission"
 className="inline-flex shrink-0 items-center gap-2 bg-white text-emergency px-7 py-3.5 rounded-full text-base font-medium hover:-translate-y-0.5 transition-all"
 >
 Emergency admission →
 </Link>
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
 06 — Admissions questions
 </div>
 <h2 className="font-display text-[36px] md:text-[48px] leading-[1.05] text-ink mb-6">
 Questions families ask before the first call.
 </h2>
 <p className="text-[17px] md:text-[18px] leading-[1.7] text-body mb-8 max-w-md">
 If your question isn&rsquo;t here, call us. Our admissions team answers honestly,
 at any hour.
 </p>
 </FadeIn>
 <FadeIn delay={0.1}>
 <div className="flex flex-wrap gap-3">
 <Button href={telLink} variant="primary" withArrow>
 Call {SITE.phone}
 </Button>
 <Button href={waLink('Hi, I have questions about the admission process.')} variant="secondary">
 WhatsApp Now
 </Button>
 </div>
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

 {/* FINAL CTA */}
 <section className="bg-ink text-white relative overflow-hidden">
 <AnimatedBlob />
 <div className="relative max-w-container mx-auto px-5 md:px-6 py-28 md:py-36">
 <div className="max-w-4xl mx-auto text-center">
 <FadeIn>
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal-sage mb-6">
 07 — Start the process
 </div>
 </FadeIn>
 <FadeIn delay={0.05}>
 <h2 className="font-display text-[clamp(30px,6vw,72px)] leading-[1.05] tracking-[-0.02em] mb-8">
 One confidential call.
 <span className="block">
 <span className="text-teal-sage">Everything else we handle.</span>
 </span>
 </h2>
 </FadeIn>
 <FadeIn delay={0.15}>
 <div className="flex flex-wrap gap-3 justify-center">
 <Button href={telLink} variant="white" size="lg" withArrow>
 Call {SITE.phone}
 </Button>
 <Button href={waLink('Hi, I\u2019d like to start the admission process.')} variant="ghost" size="lg" className="text-white hover:text-teal-sage">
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
