import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Button } from '@/components/Button';
import { FadeIn } from '@/components/ui/pulse-section';
import { ScrollingTestimonials, type Testimonial } from '@/components/ui/scrolling-testimonials';
import { BreadcrumbSchema } from '@/components/SchemaOrg';
import { ContactForm } from '@/components/ContactForm';
import { SITE, telLink, waLink } from '@/lib/site';

const PAGE_URL = '/csr';
const PAGE_TITLE = 'CSR & Community Outreach | SimranShri Rehabilitation Centre';
const PAGE_DESCRIPTION =
 'For seven years, SimranShri has run clinician-led awareness programmes on substance abuse for schools, colleges, corporates, and community organisations across North India.';

export const metadata: Metadata = {
 title: PAGE_TITLE,
 description: PAGE_DESCRIPTION,
 keywords: [
 'simranshri csr',
 'addiction awareness programme india',
 'substance abuse seminar schools',
 'college addiction awareness session',
 'corporate substance abuse awareness',
 'community outreach addiction noida',
 'world no tobacco day seminar',
 ],
 alternates: { canonical: `${SITE.url}${PAGE_URL}` },
};

const breadcrumbItems = [
 { name: 'Home', href: '/' },
 { name: 'CSR & Outreach', href: PAGE_URL },
];

const audiences = [
 {
 eyebrow: 'For schools',
 title: ['Awareness sessions', 'for students and teachers.'],
 body:
 'Age-appropriate sessions on substance use, peer pressure, and decision-making for senior school students. Separate sessions for teachers and parents on early-warning signs and how to talk to adolescents without losing them.',
 href: '#invite',
 },
 {
 eyebrow: 'For colleges',
 title: ['College workshops', 'on prevention and recovery.'],
 body:
 'Workshops with student groups, hostel councils, and counselling cells. Real-world clinical content on dependency in college environments, prescription drug crossover, early intervention, and peer referral.',
 href: '#invite',
 },
 {
 eyebrow: 'For workplaces',
 title: ['Corporate seminars', 'and tobacco-day programmes.'],
 body:
 'Hour-long seminars for manufacturing floors, office teams, and HR functions. Topics include alcohol and high-functioning dependency, prescription painkiller risk, tobacco cessation, and EAP referral pathways.',
 href: '#invite',
 },
 {
 eyebrow: 'For community',
 title: ['Free sessions', 'for NGOs, RWAs, and faith groups.'],
 body:
 'Resident welfare associations, parent-teacher associations, faith-based community groups, and grassroots NGOs working on youth, women, and family welfare. Tailored to what the host community is seeing on the ground.',
 href: '#invite',
 },
];

const reasons = [
 {
 title: 'Clinician-led, not motivational.',
 body:
 'Every session is delivered by a qualified counsellor or psychologist — not by recovered patients or external speakers. The framing is clinical and evidence-based, not moral or motivational.',
 },
 {
 title: 'No commercial pitch.',
 body:
 'Awareness sessions are not sales for SimranShri. We do not ask for referrals during the session. A confidential helpline at the end lets anyone in the room reach us privately afterwards.',
 },
 {
 title: 'Free for non-profit hosts.',
 body:
 'Schools, colleges, NGOs, RWAs, and community groups are hosted free. For corporate engagements we recover travel and material costs only — honoraria are waived for awareness work.',
 },
 {
 title: 'India-context content.',
 body:
 'We do not import Western frameworks. The substances, family dynamics, and access patterns are India-specific. Sessions reflect what we actually see at admission across Delhi NCR and Punjab.',
 },
 {
 title: 'Bilingual and accessible.',
 body:
 'Sessions are delivered in Hindi and English. Materials are visual and conversational, not slide-heavy. Q&A and one-on-one slots are built into every engagement so individuals can ask privately.',
 },
 {
 title: 'Seven years of consistency.',
 body:
 'Awareness is the half of the work that does not generate admissions. We have done it consistently since the centre opened — because prevention sits before treatment in the chain of impact.',
 },
];

const formats = [
 {
 eyebrow: 'In-person',
 title: 'We come to you.',
 body:
 'Across Delhi NCR — schools, colleges, factory floors, community halls, RWA meeting rooms. Travel within NCR included. For destinations beyond NCR (Punjab, Lucknow, Jaipur), travel is recovered at cost.',
 cta: { label: 'Schedule an in-person session', href: '#invite' },
 },
 {
 eyebrow: 'Online',
 title: 'Live virtual sessions.',
 body:
 'For corporate audiences with distributed teams, college networks across cities, or schools that prefer virtual delivery. Same clinician-led format, full Q&A, recording shared with the host afterwards.',
 cta: { label: 'Request a virtual session', href: '#invite' },
 },
];

const testimonials: Testimonial[] = [
 {
 text:
 'SimranShri’s team came to our college during de-addiction week. Their session was the most direct, useful one we had all year. No moralising, just clear clinical information our students could actually use.',
 name: 'Vice Principal',
 meta: 'Engineering College · Noida',
 },
 {
 text:
 'Our manufacturing plant invited them for World No Tobacco Day. The seminar reached over 200 staff. The HR team got a clear EAP referral pathway out of it as well.',
 name: 'HR Lead',
 meta: 'Auto-component manufacturer · Greater Noida',
 },
 {
 text:
 'I sat in for the parents’ session at my child’s school. The counsellor walked us through what to look for in adolescents without scaring anyone. Two weeks later I called them privately about my brother.',
 name: 'Parent (anonymous)',
 meta: 'Delhi public school · 2024',
 },
 {
 text:
 'Our resident welfare association hosted them for a community session on alcohol use. Free, professional, and the conversations after the session were what made the difference.',
 name: 'RWA President',
 meta: 'Sector residential complex · Noida',
 },
 {
 text:
 'We invited them every year for our annual student wellbeing week. The sessions are calibrated to age group and they refuse to use scare tactics. That is why we keep going back.',
 name: 'Counselling Cell Head',
 meta: 'Higher secondary school · Faridabad',
 },
];

const numbers = [
 { value: '7+', label: 'Years of awareness work' },
 { value: '40+', label: 'Schools, colleges & workplaces' },
 { value: '5,000+', label: 'Audience members reached' },
 { value: 'Free', label: 'For non-profit hosts' },
];

export default function Page() {
 return (
 <>
 <BreadcrumbSchema items={breadcrumbItems} />

 {/* TOP BREADCRUMB BAR */}
 <div className="bg-white border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6 py-5">
 <Breadcrumbs items={breadcrumbItems} />
 </div>
 </div>

 {/* HERO — text only, centered, big white space */}
 <section className="bg-white">
 <div className="max-w-container mx-auto px-5 md:px-6 py-24 md:py-36 lg:py-44">
 <div className="max-w-4xl mx-auto text-center">
 <FadeIn>
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-7">
 CSR &amp; Community Outreach
 </div>
 </FadeIn>
 <FadeIn delay={0.05}>
 <h1 className="font-display text-[clamp(36px,7vw,84px)] leading-[1.02] tracking-[-0.02em] text-ink mb-8">
 Trusted prevention.
 <br />
 <span className="text-teal">Awareness work since 2018.</span>
 </h1>
 </FadeIn>
 <FadeIn delay={0.1}>
 <p className="text-base md:text-xl leading-relaxed text-body max-w-2xl mx-auto mb-10">
 For over seven years, SimranShri has shown up at schools, colleges, factory floors,
 and community halls long before treatment is needed &mdash; with clinician-led
 sessions on substance abuse, prevention, and where to go when help is needed.
 </p>
 </FadeIn>
 <FadeIn delay={0.15}>
 <div className="flex flex-wrap justify-center gap-3">
 <Button href="#invite" variant="primary" withArrow>
 Invite us for a session
 </Button>
 <Button href="#audiences" variant="secondary">
 See our work
 </Button>
 </div>
 </FadeIn>
 </div>
 </div>
 </section>

 {/* NUMBERS BAND */}
 <section className="bg-snow border-y border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6 py-12 md:py-14">
 <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
 {numbers.map((n, i) => (
 <FadeIn key={n.label} delay={i * 0.05}>
 <div>
 <div className="font-display text-[36px] md:text-[44px] leading-none text-ink mb-2">
 {n.value}
 </div>
 <div className="font-mono text-[10px] uppercase tracking-widest text-muted">
 {n.label}
 </div>
 </div>
 </FadeIn>
 ))}
 </div>
 </div>
 </section>

 {/* OUR AUDIENCES — 4-card typographic grid (Hear and Say style) */}
 <section id="audiences" className="bg-white py-24 md:py-32">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-14 md:mb-20">
 <div className="lg:col-span-5">
 <FadeIn>
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-4">
 Where we work
 </div>
 <h2 className="font-display text-[clamp(30px,5vw,52px)] leading-[1.05] tracking-[-0.02em] text-ink">
 Four audiences. One conversation.
 </h2>
 </FadeIn>
 </div>
 <div className="lg:col-span-7 lg:pt-3">
 <FadeIn delay={0.08}>
 <p className="text-base md:text-lg leading-relaxed text-body max-w-xl">
 We adapt the same clinical material to four different audiences. The substances,
 the access patterns, and the questions change &mdash; the clinical framing does
 not.
 </p>
 </FadeIn>
 </div>
 </div>

 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
 {audiences.map((a, i) => (
 <FadeIn key={a.eyebrow} delay={i * 0.05}>
 <Link
 href={a.href}
 className="group block h-full rounded-card border border-border-light bg-white p-7 md:p-8 hover:border-teal hover:shadow-[0_12px_32px_-15px_rgba(200, 78, 133,0.25)] transition-all"
 >
 <div className="font-mono text-[10px] uppercase tracking-widest text-teal mb-5">
 {a.eyebrow}
 </div>
 <h3 className="font-display text-[24px] md:text-[28px] leading-[1.1] tracking-[-0.01em] text-ink mb-5">
 {a.title[0]}
 <br />
 {a.title[1]}
 </h3>
 <p className="text-[14px] md:text-[15px] leading-[1.65] text-body mb-6">
 {a.body}
 </p>
 <span className="inline-flex items-center gap-1.5 text-sm font-medium text-teal group-hover:gap-2.5 transition-all">
 Learn more
 <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden>
 <path d="M5 8H11M11 8L8 5M11 8L8 11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
 </svg>
 </span>
 </Link>
 </FadeIn>
 ))}
 </div>
 </div>
 </section>

 {/* WHY US — 6 reasons in 2-column typographic rows */}
 <section className="bg-snow py-24 md:py-32 border-y border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <div className="max-w-3xl mb-14 md:mb-20">
 <FadeIn>
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-4">
 Why partner with SimranShri
 </div>
 <h2 className="font-display text-[clamp(30px,5vw,52px)] leading-[1.05] tracking-[-0.02em] text-ink">
 Six reasons our hosts keep inviting us back.
 </h2>
 </FadeIn>
 </div>

 <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-20 gap-y-12 md:gap-y-14">
 {reasons.map((r, i) => (
 <FadeIn key={r.title} delay={(i % 2) * 0.05}>
 <div>
 <div className="font-mono text-[10px] uppercase tracking-widest text-muted mb-3">
 {String(i + 1).padStart(2, '0')}
 </div>
 <h3 className="font-display text-[22px] md:text-[26px] leading-tight text-ink mb-3">
 {r.title}
 </h3>
 <p className="text-[15px] md:text-[16px] leading-[1.7] text-body">{r.body}</p>
 </div>
 </FadeIn>
 ))}
 </div>
 </div>
 </section>

 {/* WHERE TO FIND US — 2 cards (in-person + online) */}
 <section className="bg-white py-24 md:py-32">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <div className="max-w-3xl mb-14 md:mb-20">
 <FadeIn>
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-4">
 How we deliver
 </div>
 <h2 className="font-display text-[clamp(30px,5vw,52px)] leading-[1.05] tracking-[-0.02em] text-ink">
 In your room or on your screen.
 </h2>
 </FadeIn>
 </div>

 <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
 {formats.map((f, i) => (
 <FadeIn key={f.eyebrow} delay={i * 0.05}>
 <article className="h-full rounded-card border border-border-light bg-snow p-8 md:p-10">
 <div className="font-mono text-[10px] uppercase tracking-widest text-teal mb-4">
 {f.eyebrow}
 </div>
 <h3 className="font-display text-[28px] md:text-[36px] leading-tight tracking-[-0.01em] text-ink mb-4">
 {f.title}
 </h3>
 <p className="text-[15px] md:text-[16px] leading-[1.7] text-body mb-7">
 {f.body}
 </p>
 <Link
 href={f.cta.href}
 className="group inline-flex items-center gap-1.5 text-sm font-medium text-teal hover:gap-2.5 transition-all"
 >
 {f.cta.label}
 <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden>
 <path d="M5 8H11M11 8L8 5M11 8L8 11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
 </svg>
 </Link>
 </article>
 </FadeIn>
 ))}
 </div>
 </div>
 </section>

 {/* TESTIMONIAL CAROUSEL */}
 <section className="bg-snow py-24 md:py-32 border-y border-border-light overflow-hidden">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <div className="max-w-3xl mb-14 md:mb-16 text-center mx-auto">
 <FadeIn>
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-4">
 What hosts say
 </div>
 <h2 className="font-display text-[clamp(30px,5vw,52px)] leading-[1.05] tracking-[-0.02em] text-ink">
 Voices from the rooms we have walked into.
 </h2>
 </FadeIn>
 </div>
 </div>
 <ScrollingTestimonials testimonials={testimonials} />
 </section>

 {/* INVITE FORM */}
 <section id="invite" className="bg-white py-24 md:py-32 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
 <div className="lg:col-span-5">
 <FadeIn>
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-4">
 Invite us
 </div>
 <h2 className="font-display text-[clamp(28px,5vw,44px)] leading-[1.05] tracking-[-0.02em] text-ink mb-5">
 Hosting an awareness session.
 </h2>
 <p className="text-base md:text-lg leading-relaxed text-body mb-7">
 Tell us who the audience is, when you would like the session, and roughly how
 many people we should plan for. We respond within one working day with available
 dates and a session outline tailored to your group.
 </p>
 <ul className="space-y-3 text-[15px] text-body">
 <li className="flex gap-3">
 <span className="font-mono text-teal mt-1">&mdash;</span>
 Schools, colleges, NGOs, RWAs &mdash; free
 </li>
 <li className="flex gap-3">
 <span className="font-mono text-teal mt-1">&mdash;</span>
 Corporate engagements &mdash; travel + materials at cost
 </li>
 <li className="flex gap-3">
 <span className="font-mono text-teal mt-1">&mdash;</span>
 Delivered in Hindi and English
 </li>
 <li className="flex gap-3">
 <span className="font-mono text-teal mt-1">&mdash;</span>
 1&ndash;2 hour session, optional Q&amp;A and one-on-one slots
 </li>
 </ul>
 </FadeIn>
 </div>

 <div className="lg:col-span-7">
 <FadeIn delay={0.1}>
 <ContactForm source="csr" variant="light" />
 </FadeIn>
 </div>
 </div>
 </div>
 </section>

 {/* QUIET CLOSING — text-only band */}
 <section className="bg-white py-24 md:py-32">
 <div className="max-w-3xl mx-auto px-5 md:px-6 text-center">
 <FadeIn>
 <h2 className="font-display text-[clamp(28px,5.5vw,56px)] leading-[1.05] tracking-[-0.02em] text-ink mb-8">
 Awareness is prevention.
 <br />
 <span className="text-teal">Let us show up at yours.</span>
 </h2>
 </FadeIn>
 <FadeIn delay={0.1}>
 <div className="flex flex-wrap justify-center gap-3">
 <Button href={waLink('Hi, I would like to invite SimranShri for an awareness session at our school / college / workplace.')} variant="primary" size="lg" withArrow>
 WhatsApp Now
 </Button>
 <Button href={telLink} variant="secondary" size="lg">
 Call {SITE.phone}
 </Button>
 </div>
 </FadeIn>
 </div>
 </section>
 </>
 );
}
