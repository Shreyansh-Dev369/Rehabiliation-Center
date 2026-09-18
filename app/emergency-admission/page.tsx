import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Button } from '@/components/Button';
import { FadeIn } from '@/components/ui/pulse-section';
import { ContactForm } from '@/components/ContactForm';
import { BreadcrumbSchema } from '@/components/SchemaOrg';
import { SITE, telLink, waLink } from '@/lib/site';

const PAGE_URL = '/emergency-admission';
const PAGE_TITLE = 'Emergency Admission | Same-Day Rehab Admission | SimranShri Noida';
const PAGE_DESCRIPTION =
 'Need immediate help for addiction? SimranShri provides same-day emergency admissions for alcohol and drug addiction across Delhi NCR. Call +91 99580 24680 — admissions desk is staffed 24×7.';

export const metadata: Metadata = {
 title: PAGE_TITLE,
 description: PAGE_DESCRIPTION,
 keywords: [
 'emergency rehab admission',
 'same day rehab noida',
 'urgent admission delhi ncr',
 'emergency de-addiction centre',
 'same day detox admission',
 'alcohol emergency admission',
 'drug emergency admission',
 ],
 alternates: { canonical: `${SITE.url}${PAGE_URL}` },
};

const breadcrumbItems = [
 { name: 'Home', href: '/' },
 { name: 'Emergency Admission', href: PAGE_URL },
];

const emergencySigns = [
 {
 title: 'Severe withdrawal in progress',
 body: 'Shaking, seizures, hallucinations, vomiting, severe anxiety, or confusion during attempted withdrawal. Alcohol and Sedative withdrawal can be clinically serious. Do not wait.',
 },
 {
 title: 'Overdose risk or recent overdose',
 body: 'Recent overdose event, visible drug paraphernalia with escalating use, or the patient is using quantities that have previously caused overdose. This needs same-day admission with clinical supervision.',
 },
 {
 title: 'Acute self-harm or crisis behaviour',
 body: 'Patient is in acute crisis, expressing intent to harm themselves, or behaviour has escalated beyond what the family can safely manage at home. Our team coordinates immediate clinical supervision alongside admission.',
 },
 {
 title: 'Violence or danger at home',
 body: 'Patient\u2019s substance-use behaviour is putting family members (especially children or elderly) at physical risk. Immediate removal to a clinical environment protects both patient and family.',
 },
];

const whatWeDo = [
 {
 label: 'Minute 0',
 title: 'Call or WhatsApp',
 body: 'Dial +91 99580 24680 or WhatsApp the same number. Someone answers immediately — we do not use call queues. A clinical counsellor takes the call directly.',
 },
 {
 label: 'Minutes 1–10',
 title: 'Rapid clinical assessment',
 body: 'Structured questions over phone to establish urgency, patient current condition, substance involved, immediate risks. No lengthy forms — clinical triage in real time.',
 },
 {
 label: 'Minutes 10–30',
 title: 'Pickup team dispatched',
 body: 'Pickup vehicle with trained staff dispatched from Noida. For Delhi NCR locations, typical arrival within 45 minutes to 1 hour. Pickup staff coordinate in real time with family and patient.',
 },
 {
 label: 'Hour 1–3',
 title: 'Arrival & stabilisation',
 body: 'Patient arrives at Sector 92 facility. On-site psychiatrist conducts immediate clinical assessment. Withdrawal management begins where clinically indicated. Admission paperwork completed in parallel, not as a gate.',
 },
];

export default function Page() {
 return (
 <>
 <BreadcrumbSchema items={breadcrumbItems} />

 {/* HERO — emergency-red accent */}
 <section className="bg-white pt-12 md:pt-16 pb-16 md:pb-20 border-b border-border-light relative overflow-hidden">
 {/* Subtle red pulse glow in the background */}
 <div
 aria-hidden
 className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-emergency/5 blur-3xl pointer-events-none"
 />

 <div className="relative max-w-container mx-auto px-5 md:px-6">
 <Breadcrumbs items={breadcrumbItems} />

 <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mt-6">
 <div className="lg:col-span-8">
 <FadeIn>
 <div className="inline-flex items-center gap-2.5 rounded-full border border-emergency/30 bg-emergency/5 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-emergency mb-7">
 <span className="emergency-dot inline-block w-2 h-2 rounded-full bg-emergency" aria-hidden />
 Same-day emergency admission
 </div>
 </FadeIn>

 <FadeIn delay={0.05}>
 <h1 className="font-display text-[clamp(36px,6vw,72px)] leading-[1.02] tracking-[-0.02em] text-ink mb-6">
 Emergency admission — we are ready right now.
 </h1>
 </FadeIn>

 <FadeIn delay={0.1}>
 <p className="text-lg md:text-xl text-body leading-relaxed max-w-2xl mb-8">
 If someone is in acute withdrawal, at overdose risk, or in a crisis that the
 family cannot safely manage — this page is for you. Skip the forms. Call now.
 </p>
 </FadeIn>

 <FadeIn delay={0.15}>
 <div className="flex flex-col sm:flex-row gap-3">
 <a
 href={telLink}
 className="group inline-flex items-center justify-center gap-2.5 md:gap-3 rounded-full bg-emergency text-white px-5 md:px-8 py-3.5 md:py-5 text-base md:text-xl font-medium shadow-[0_8px_28px_rgba(160, 31, 77,0.35)] hover:bg-[#7d1539] hover:-translate-y-0.5 transition-all"
 >
 <span className="emergency-dot inline-block w-2 md:w-2.5 h-2 md:h-2.5 rounded-full bg-white" aria-hidden />
 Call {SITE.phone} now
 <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden className="transition-transform group-hover:translate-x-1">
 <path d="M5 8H11M11 8L8 5M11 8L8 11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
 </svg>
 </a>
 <a
 href={waLink('EMERGENCY — I need immediate help.')}
 className="inline-flex items-center justify-center gap-2 rounded-full border border-border-cool bg-white text-ink px-5 md:px-7 py-3 md:py-4 text-sm md:text-lg font-medium hover:border-teal hover:text-teal transition-all"
 >
 WhatsApp instead
 </a>
 </div>
 </FadeIn>

 <FadeIn delay={0.2}>
 <p className="mt-8 font-mono text-[11px] uppercase tracking-widest text-muted">
 Admissions desk · 24×7 · 365 days
 </p>
 </FadeIn>
 </div>

 {/* Right side: key emergency facts card */}
 <FadeIn delay={0.1} className="lg:col-span-4">
 <div className="rounded-card bg-ink text-white p-8 md:p-10 relative overflow-hidden">
 <div
 aria-hidden
 className="absolute top-0 right-0 w-40 h-40 rounded-full bg-emergency/20 blur-3xl pointer-events-none"
 />
 <div className="relative">
 <div className="font-mono text-[10px] uppercase tracking-widest text-teal-sage mb-4">
 What happens next
 </div>
 <ul className="space-y-4 text-[15px] leading-[1.55] text-white/90">
 <li className="flex gap-3">
 <span className="font-display text-xl text-emergency leading-none shrink-0">01</span>
 <span>You call. Someone answers directly, not a queue.</span>
 </li>
 <li className="flex gap-3">
 <span className="font-display text-xl text-emergency leading-none shrink-0">02</span>
 <span>10-minute clinical triage over phone.</span>
 </li>
 <li className="flex gap-3">
 <span className="font-display text-xl text-emergency leading-none shrink-0">03</span>
 <span>Pickup team dispatched to your location.</span>
 </li>
 <li className="flex gap-3">
 <span className="font-display text-xl text-emergency leading-none shrink-0">04</span>
 <span>Arrival &amp; stabilisation at our Noida facility.</span>
 </li>
 </ul>
 </div>
 </div>
 </FadeIn>
 </div>
 </div>
 </section>

 {/* WHEN THIS PAGE IS FOR YOU */}
 <section className="bg-snow py-24 md:py-32 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <div className="max-w-2xl mb-14">
 <FadeIn>
 <div className="font-mono text-[11px] uppercase tracking-widest text-emergency mb-4">
 When emergency admission applies
 </div>
 <h2 className="font-display text-[36px] md:text-[48px] leading-[1.05] text-ink">
 If any of the situations below apply, do not wait.
 </h2>
 </FadeIn>
 </div>

 <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
 {emergencySigns.map((sign, i) => (
 <FadeIn key={sign.title} delay={i * 0.06}>
 <article className="h-full rounded-card bg-white border border-border-light p-8 md:p-10 border-l-4 border-l-emergency">
 <h3 className="font-display text-[22px] md:text-[26px] text-ink leading-tight mb-4">
 {sign.title}
 </h3>
 <p className="text-[15.5px] leading-[1.65] text-body">{sign.body}</p>
 </article>
 </FadeIn>
 ))}
 </div>
 </div>
 </section>

 {/* WHAT WE DO — 4-step rapid pathway */}
 <section className="bg-white py-24 md:py-32 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16">
 <div className="lg:col-span-5">
 <FadeIn>
 <div className="font-mono text-[11px] uppercase tracking-widest text-emergency mb-4">
 Emergency pathway
 </div>
 <h2 className="font-display text-[36px] md:text-[48px] leading-[1.05] text-ink">
 Four steps. Typically under 90 minutes from call to admission.
 </h2>
 </FadeIn>
 </div>
 <div className="lg:col-span-7 lg:pt-6">
 <FadeIn delay={0.08}>
 <p className="text-[17px] md:text-[18px] leading-[1.7] text-body max-w-2xl">
 Emergency admission bypasses the standard planned-admission assessment process.
 Clinical triage happens over phone; Clinical assessment happens on arrival
 at our facility. Admission paperwork completes in parallel with treatment onset.
 </p>
 </FadeIn>
 </div>
 </div>

 <ol className="space-y-6">
 {whatWeDo.map((step, i) => (
 <FadeIn key={step.title} delay={i * 0.05}>
 <li className="rounded-card bg-snow border border-border-light p-7 md:p-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start">
 <div className="md:col-span-3 font-mono text-[12px] uppercase tracking-widest text-emergency font-medium">
 {step.label}
 </div>
 <div className="md:col-span-4">
 <h3 className="font-display text-[22px] md:text-[26px] leading-tight text-ink">
 {step.title}
 </h3>
 </div>
 <div className="md:col-span-5">
 <p className="text-[15.5px] leading-[1.65] text-body">{step.body}</p>
 </div>
 </li>
 </FadeIn>
 ))}
 </ol>
 </div>
 </section>

 {/* CONTACT FORM — emergency variant */}
 <section className="bg-teal-muted/40 py-24 md:py-32 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
 <div className="lg:col-span-5">
 <FadeIn>
 <div className="lg:sticky lg:top-28">
 <div className="font-mono text-[11px] uppercase tracking-widest text-emergency mb-4">
 Calling isn&rsquo;t possible?
 </div>
 <h2 className="font-display text-[36px] md:text-[44px] leading-[1.1] text-ink mb-6">
 Leave your number. We&rsquo;ll call you within minutes.
 </h2>
 <p className="text-[17px] md:text-[18px] leading-[1.7] text-body max-w-md mb-6">
 If the patient is in the same room and calling would be unsafe, submit the form
 below with &ldquo;Same day&rdquo; urgency. Our admissions counsellor will call
 the number you provide — discreetly.
 </p>
 <p className="font-mono text-[11px] uppercase tracking-widest text-muted">
 Prefer to call? {SITE.phone} · 24×7
 </p>
 </div>
 </FadeIn>
 </div>
 <div className="lg:col-span-7">
 <FadeIn delay={0.08}>
 <ContactForm source="emergency-admission" />
 </FadeIn>
 </div>
 </div>
 </div>
 </section>

 {/* FINAL BIG CALL CTA */}
 <section className="bg-emergency text-white relative overflow-hidden">
 <div className="relative max-w-container mx-auto px-5 md:px-6 py-24 md:py-32">
 <div className="max-w-4xl mx-auto text-center">
 <FadeIn>
 <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-white/85 mb-6">
 <span className="emergency-dot inline-block w-2 h-2 rounded-full bg-white" aria-hidden />
 Don&rsquo;t wait
 </div>
 </FadeIn>
 <FadeIn delay={0.05}>
 <h2 className="font-display text-[clamp(30px,6vw,72px)] leading-[1.05] tracking-[-0.02em] mb-8">
 If this is an emergency —
 <span className="block">call us right now.</span>
 </h2>
 </FadeIn>
 <FadeIn delay={0.15}>
 <div className="flex flex-wrap gap-3 justify-center">
 <a
 href={telLink}
 className="inline-flex items-center justify-center gap-2.5 md:gap-3 rounded-full bg-white text-emergency px-5 md:px-8 py-3.5 md:py-5 text-base md:text-xl font-medium shadow-[0_8px_28px_rgba(0,0,0,0.25)] hover:-translate-y-0.5 transition-all"
 >
 Call {SITE.phone}
 <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
 <path d="M5 8H11M11 8L8 5M11 8L8 11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
 </svg>
 </a>
 </div>
 </FadeIn>
 <FadeIn delay={0.2}>
 <p className="mt-10 font-mono text-[11px] uppercase tracking-widest text-white/70">
 Admissions desk 24×7 · Government approved · Confidential
 </p>
 </FadeIn>
 </div>
 </div>
 </section>
 </>
 );
}
