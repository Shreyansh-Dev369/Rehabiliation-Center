import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { LabelTag } from '@/components/LabelTag';
import { Section } from '@/components/Section';
import { FAQ } from '@/components/FAQ';
import { FAQSchema } from '@/components/SchemaOrg';
import {
 IconCup,
 IconPill,
 IconDroplet,
 IconFamily,
 IconSpeech,
 IconCompass,
 IconShield,
 IconLock,
 IconHeart,
 IconHands,
 IconClock,
 IconRecycle,
} from '@/components/SketchIcons';
import { PulseFitHero } from '@/components/ui/pulse-fit-hero';
import { PulseSection, FadeIn, PillTag } from '@/components/ui/pulse-section';
import { PulseCard } from '@/components/ui/pulse-card';
import { ScrollingTestimonials } from '@/components/ui/scrolling-testimonials';
import { PanInTitle } from '@/components/ui/pan-in-title';
import { AnimatedBlob } from '@/components/ui/animated-blob';
import { PickupCalculator } from '@/components/ui/pickup-calculator';
import { ContactForm } from '@/components/ContactForm';
import { photos } from '@/lib/assets';
import { SITE, telLink, waLink } from '@/lib/site';

const heroPrograms = [
 {
 image: '/cards/new/alcohol-addiction.png',
 category: 'Alcohol',
 title: 'Alcohol De-Addiction',
 href: '/alcohol-addiction-treatment',
 },
 {
 image: '/cards/new/drug-addiction.png',
 category: 'Narcotics',
 title: 'Drug De-Addiction',
 href: '/drug-addiction-treatment',
 },
 {
 image: '/simranshri/Simranshri_counselling_session.jpeg',
 category: 'Monitoring',
 title: 'withdrawal monitoring Program',
 href: '/detox-program-india',
 },
 {
 image: '/simranshri/Simranshri_counselor_counselling.jpeg',
 category: 'Family',
 title: 'Family Therapy',
 href: '/family-therapy-addiction-india',
 },
 {
 image: '/cards/new/de-addiction-counselling.png',
 category: 'Counselling',
 title: 'De-Addiction Counselling',
 href: '/de-addiction-counselling',
 },
 {
 image: '/simranshri/Simranshri_mindfulness_class.jpeg',
 category: 'Aftercare',
 title: 'Relapse Prevention',
 href: '/relapse-prevention-aftercare-india',
 },
];

export const metadata: Metadata = {
 title: 'SimranShri Rehabilitation Centre Noida | Alcohol & Drug Addiction Treatment Delhi NCR',
 description:
 'Government approved counselling focused rehabilitation centre in Noida for alcohol and drug de-addiction, family counselling, withdrawal monitoring, and structured recovery support across Delhi NCR. 24/7 confidential admissions: +91 99580 24680.',
 alternates: { canonical: 'https://simranshrirehab.com' },
};

const programs = [
 {
 Icon: IconCup,
 title: 'Alcohol Rehabilitation',
 body: 'Clinical supervision, withdrawal symptom monitoring, counselling, routine building, and structured residential support with family involvement at every stage.',
 href: '/alcohol-addiction-treatment',
 },
 {
 Icon: IconPill,
 title: 'Drug Addiction Treatment',
 body: 'Evidence-led treatment for opioid, smack, cocaine, prescription drug, and poly-substance addiction - individualised and intensive.',
 href: '/drug-addiction-treatment',
 },
 {
 Icon: IconDroplet,
 title: 'Detox Program',
 body: 'supervised early recovery support that monitors withdrawal discomfort, hydration, rest, sleep, anxiety, and emotional stability.',
 href: '/detox-program-india',
 },
 {
 Icon: IconFamily,
 title: 'Family Therapy',
 body: 'Addiction affects the whole family. Our structured family therapy helps loved ones heal together - communication, boundaries, and post-discharge planning.',
 href: '/family-therapy-addiction-india',
 },
 {
 Icon: IconSpeech,
 title: 'De-Addiction Counselling',
 body: 'Structured one-on-one and group counselling that addresses the psychological drivers of addiction - identifying triggers, breaking behavioural patterns, and building the coping skills for sustained sobriety.',
 href: '/de-addiction-counselling',
 },
 {
 Icon: IconCompass,
 title: 'Relapse Prevention & Aftercare',
 body: 'Continued guidance after discharge through counselling follow ups, family communication, trigger awareness, routine building, and relapse prevention awareness.',
 href: '/relapse-prevention-aftercare-india',
 },
];

const admissionSteps = [
 {
 title: 'One confidential call',
 body: 'Reach out any time, day or night. Our admissions team listens without judgment and gathers the basic information needed to understand urgency, substance pattern, and family context.',
 },
 {
 title: 'Assessment and treatment match',
 body: 'A clinical assessment matches your loved one to the right treatment pathway - inpatient, outpatient, or detox-first - based on substance type, severity of dependency, and health history.',
 },
 {
 title: 'Planned admission',
 body: 'We guide the family through every practical step: what to bring, what to expect on Day 1, how communication will work during treatment, and what the discharge plan looks like.',
 },
 {
 title: 'Structured recovery begins',
 body: 'Treatment starts with observation and stabilisation support, followed by counselling, group sessions, family sessions, routine building, and clear discharge guidance.',
 },
];

const trustCards = [
 {
 Icon: IconShield,
 photo: photos.roomTwoBeds,
 title: 'Government approved centre',
 body: 'Approved by the Uttar Pradesh Government Department as per applicable norms. SimranShri follows required admission, documentation, safety, and operational procedures for a responsible counselling and rehabilitation environment.',
 },
 {
 Icon: IconLock,
 photo: photos.facilityCounselling,
 title: 'Confidential Process',
 body: 'Every inquiry, assessment, and admission is handled with complete confidentiality. Your family\u2019s situation is never disclosed without explicit consent.',
 },
 {
 Icon: IconHeart,
 photo: photos.prayerSession,
 title: 'Clinical + Holistic',
 body: 'A qualified psychiatrist leads clinical supervision. Counselling, yoga, meditation, art therapy, and the 12-step framework address the full person - not just the addiction.',
 },
 {
 Icon: IconHands,
 photo: photos.roomThreeBeds,
 title: 'Family as Partners',
 body: 'Families are not kept at a distance. Regular family therapy sessions, a dedicated family resource library, and post-discharge support make families active participants in recovery.',
 },
 {
 Icon: IconClock,
 photo: photos.roomFiveBeds,
 title: '24/7 Admissions',
 body: 'The addiction does not keep office hours. Neither do we. Our admissions desk is staffed round the clock - call or WhatsApp any time and a real person responds.',
 },
 {
 Icon: IconRecycle,
 photo: photos.entrance,
 title: 'Continued Support',
 body: 'Before discharge, the patient and family are guided on next steps, counselling follow ups, support systems, routine building, and relapse warning signs to watch for.',
 },
];

const testimonials = [
 {
 text: 'My brother was addicted to alcohol for four years. We admitted him to SimranShri six months ago and our lives have genuinely changed. The behavioural change in him - and the willingness to stay in recovery - has been remarkable.',
 name: 'Naina S.',
 meta: 'Delhi · Chartered Accountant',
 },
 {
 text: 'I was a multi-drug user for several years. Deciding to admit myself was the hardest thing I have ever done. The counselling sessions helped me understand why I was using - not just stop.',
 name: 'Himanshu R.',
 meta: 'Kanpur · Lawyer',
 },
 {
 text: 'My father\u2019s alcoholism was destroying our family. The staff handled his aggression, his resistance, and his fear with extraordinary patience. After eight months, he is a different man.',
 name: 'Harshit M.',
 meta: 'Delhi · Entrepreneur',
 },
 {
 text: 'My older brother was addicted to smack and cigarettes. He was violent and unmanageable. Our psychiatrist recommended SimranShri. The change in his thoughts and behaviour after six months is extraordinary.',
 name: 'Chandan K.',
 meta: 'Noida · Student',
 },
 {
 text: 'The admissions team answered my call at 2 AM and spoke to me like a friend, not a salesperson. That first conversation gave me hope when I had none left.',
 name: 'Priya T.',
 meta: 'Ghaziabad · Homemaker',
 },
 {
 text: 'Family therapy was the part I was most skeptical about. Six months later, I can say honestly: it changed our marriage more than it changed my husband\u2019s drinking.',
 name: 'Anjali V.',
 meta: 'Noida · Architect',
 },
 {
 text: 'After two failed attempts at other centres, SimranShri was different from Day 1. The structured aftercare guidance is why my son has stayed sober for 14 months.',
 name: 'Ravi P.',
 meta: 'Jaipur · Business Owner',
 },
 {
 text: 'The emergency admission process saved our son\u2019s life. Within three hours of the call, he was admitted, stabilised, and his withdrawal was being managed clinically.',
 name: 'Sunita A.',
 meta: 'Faridabad · Teacher',
 },
 {
 text: 'Seven years of prescription drug dependency. SimranShri\u2019s psychiatrist understood the pharmacology, the behaviour, and the shame. I am 11 months clean.',
 name: 'Mohit J.',
 meta: 'Gurugram · Consultant',
 },
];

const faqs = [
 {
 q: 'How quickly can admission happen?',
 a: 'Admissions guidance begins immediately after a confidential call. Planned admissions can happen within 24 - 48 hours depending on assessment outcomes. Emergency admissions are facilitated same-day.',
 },
 {
 q: 'Is the process completely confidential?',
 a: 'Yes. Every inquiry, assessment, conversation, and admission record is handled with strict confidentiality. We never share patient or family information with anyone outside the clinical team without explicit written consent.',
 },
 {
 q: 'What if my loved one refuses to go?',
 a: 'This is the most common situation families face. Our admissions counsellors are trained to guide families through intervention approaches, motivational techniques, and the right moment to initiate treatment. Call us before you conclude it is impossible.',
 },
 {
 q: 'Does detox always have to happen first?',
 a: 'Not always. It depends on the substance, duration, and severity of use. Our clinical assessment determines whether clinically supervised withdrawal support is required before entering the main rehabilitation program.',
 },
 {
 q: 'Can family members visit during treatment?',
 a: 'Yes - within the structured family session framework. Regular family therapy sessions are built into the treatment program. Unstructured visits are managed carefully to protect the patient\u2019s early recovery environment.',
 },
 {
 q: 'How long does rehabilitation take?',
 a: "Most residential recovery programs at SimranShri usually run for 3 to 6 months, depending on the individual's condition, progress, family situation, and clinical assessment. Recovery is not treated as a fixed timeline. The duration is reviewed carefully so that each person receives the level of support they actually need.",
 },
 {
 q: 'What types of addiction does SimranShri treat?',
 a: 'SimranShri provides support for alcohol dependence, drug dependence, opioid dependence, cocaine addiction, prescription drug misuse, tobacco dependence, porn addiction, gambling addiction, gaming addiction, and related behavioural concerns. Our focus is de addiction, counselling, emotional recovery, relapse awareness, and family supported rehabilitation.',
 },
 {
 q: 'Do you provide aftercare after discharge?',
 a: 'Yes. After discharge, SimranShri explains a systematic and customised way forward to the patient and family. The guidance may include follow up counselling, family communication, relapse awareness, daily routine recommendations, support group participation, and warning signs to watch for. A clear discharge guidance is not provided as a standard document, but the next steps are clearly explained before discharge.',
 },
];

const trustStackLayout = [
 { closedX: '-7%', closedY: '-8%', closedR: '-5deg', openX: '-82%', openY: '-45%', openR: '-6deg' },
 { closedX: '-4%', closedY: '-5%', closedR: '4deg', openX: '0%', openY: '-50%', openR: '2deg' },
 { closedX: '-1%', closedY: '-2%', closedR: '-2deg', openX: '82%', openY: '-43%', openR: '6deg' },
 { closedX: '2%', closedY: '2%', closedR: '5deg', openX: '-82%', openY: '47%', openR: '5deg' },
 { closedX: '5%', closedY: '5%', closedR: '-4deg', openX: '0%', openY: '52%', openR: '-2deg' },
 { closedX: '8%', closedY: '8%', closedR: '3deg', openX: '82%', openY: '45%', openR: '4deg' },
];

type TrustStackStyle = CSSProperties & Record<'--closed-x' | '--closed-y' | '--closed-r' | '--open-x' | '--open-y' | '--open-r', string>;

export default function HomePage() {
 return (
 <>
 <FAQSchema questions={faqs} />

 {/* HERO - PulseFit pattern with SimranShri copy and treatment program cards */}
 <PulseFitHero
 hideHeader
 title="Recovery begins with one confidential call."
 subtitle="Government approved alcohol and drug de-addiction treatment across Noida and Delhi NCR. Private, compassionate, and clinically structured at every step."
 primaryAction={{ label: 'Call Admissions', href: telLink }}
 secondaryAction={{ label: 'WhatsApp Now', href: waLink() }}
 disclaimer="*Confidential · No pressure · Available 24 hours"
 socialProof={{
 avatars: [
 'https://i.pravatar.cc/150?img=12',
 'https://i.pravatar.cc/150?img=32',
 'https://i.pravatar.cc/150?img=47',
 'https://i.pravatar.cc/150?img=68',
 ],
 text: 'more than 2,000 families across North India',
 }}
 programs={heroPrograms}
 />


 {/* ADMISSIONS - vertical left-sticky timeline */}
 <section className="bg-white py-24 md:py-32 border-t border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
 {/* Left sticky column */}
 <div className="lg:col-span-5">
 <div className="lg:sticky lg:top-28">
 <FadeIn>
 <h2 className="font-display text-4xl md:text-5xl text-ink leading-[1.05] mb-6">
 A clear path into treatment - no confusion, no pressure.
 </h2>
 </FadeIn>
 <FadeIn delay={0.05}>
 <p className="text-base text-body leading-relaxed mb-8">
 Four clinical steps from the first call to structured recovery. Most families
 complete the admission pathway within 24 - 48 hours.
 </p>
 </FadeIn>
 <FadeIn delay={0.1}>
 <div className="flex flex-wrap gap-3">
 <Button href="/admission-process" variant="primary" withArrow>
 Start the Process
 </Button>
 <Button href="/emergency-admission" variant="emergency" withEmergencyDot>
 Emergency Admission
 </Button>
 </div>
 </FadeIn>
 </div>
 </div>

 {/* Right column - vertical timeline */}
 <div className="lg:col-span-7 relative">
 {/* Vertical connecting line */}
 <div
 aria-hidden
 className="absolute left-[27px] top-6 bottom-6 w-px bg-gradient-to-b from-teal/40 via-teal/20 to-transparent"
 />

 <ol className="space-y-12 md:space-y-16 relative">
 {admissionSteps.map((step, i) => (
 <FadeIn key={step.title} delay={i * 0.08}>
 <li className="relative pl-20">
 <div className="absolute left-0 top-0 w-14 h-14 rounded-full bg-white border border-teal/20 shadow-[0_4px_20px_rgba(200, 78, 133,0.15)] flex items-center justify-center">
 <span className="font-display text-xl text-teal">
 {String(i + 1).padStart(2, '0')}
 </span>
 </div>
 <h3 className="font-display text-[26px] md:text-[28px] text-ink leading-tight mb-3">
 {step.title}
 </h3>
 <p className="text-body leading-relaxed text-[15px] max-w-xl">{step.body}</p>
 </li>
 </FadeIn>
 ))}
 </ol>
 </div>
 </div>
 </section>

 {/* WHY SIMRANSHRI */}
 <section className="bg-ink text-white relative overflow-hidden py-20 md:py-28">
 <AnimatedBlob />

 <div className="relative max-w-container mx-auto px-5 md:px-6">
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
 <div className="lg:col-span-4">
 <FadeIn>
 <PillTag className="mb-6">Why families trust us</PillTag>
 <h2 className="font-display text-[clamp(34px,5vw,58px)] leading-[1.02] text-white">
 Clinical care with visible proof.
 </h2>
 <p className="mt-5 text-white/70 text-[17px] leading-relaxed">
 The essentials families look for before admission: approval,
 confidentiality, clinical supervision, counselling support, family involvement,
 round-the-clock access, and clear guidance after discharge.
 </p>
 </FadeIn>
 </div>

 <div className="lg:col-span-8">
 <FadeIn delay={0.08}>
 <div
 tabIndex={0}
 className="group relative min-h-[980px] sm:min-h-[760px] lg:min-h-[560px] outline-none"
 aria-label="SimranShri trust credentials"
 >
 <div className="absolute inset-0 hidden lg:block rounded-[32px] bg-white/[0.03] border border-white/10 backdrop-blur-xl" />

 {trustCards.map((c, i) => {
 const Icon = c.Icon;
 const layout = trustStackLayout[i];
 const style: TrustStackStyle = {
 '--closed-x': layout.closedX,
 '--closed-y': layout.closedY,
 '--closed-r': layout.closedR,
 '--open-x': layout.openX,
 '--open-y': layout.openY,
 '--open-r': layout.openR,
 };

 return (
 <article
 key={c.title}
 style={style}
 className="relative mb-4 min-h-[150px] rounded-2xl border border-white/14 bg-white/[0.08] p-4 shadow-[0_24px_90px_rgba(0,0,0,0.32)] backdrop-blur-xl transition-all duration-500 ease-out hover:z-40 hover:-translate-y-1 focus-within:z-40 sm:min-h-[170px] lg:absolute lg:left-1/2 lg:top-1/2 lg:mb-0 lg:w-[31%] lg:min-w-[220px] lg:-translate-x-1/2 lg:-translate-y-1/2 lg:[transform:translate(calc(-50%_+_var(--closed-x)),calc(-50%_+_var(--closed-y)))_rotate(var(--closed-r))] lg:group-hover:[transform:translate(calc(-50%_+_var(--open-x)),calc(-50%_+_var(--open-y)))_rotate(var(--open-r))] lg:group-focus:[transform:translate(calc(-50%_+_var(--open-x)),calc(-50%_+_var(--open-y)))_rotate(var(--open-r))]"
 >
 <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/16 via-white/[0.03] to-transparent" />
 <div className="relative flex h-full gap-4 lg:block">
 <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-xl bg-white/10 sm:h-32 sm:w-36 lg:h-28 lg:w-full">
 {/* eslint-disable-next-line @next/next/no-img-element */}
 <img
 src={c.photo.src}
 alt={c.photo.alt}
 className="absolute inset-0 h-full w-full object-cover"
 loading="lazy"
 />
 <div className="absolute inset-0 bg-ink/10" />
 </div>

 <div className="min-w-0 lg:mt-4">
 <div className="mb-3 flex items-center gap-2">
 <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10">
 <Icon className="h-4 w-4 text-white" />
 </span>
 <span className="font-mono text-[10px] uppercase tracking-widest text-white/45">
 {String(i + 1).padStart(2, '0')}
 </span>
 </div>
 <h3 className="font-display text-[24px] leading-[1.05] text-white lg:text-[25px]">
 {c.title}
 </h3>
 <p className="mt-2 text-[14px] leading-relaxed text-white/68 lg:line-clamp-4">
 {c.body}
 </p>
 </div>
 </div>
 </article>
 );
 })}

 <div className="pointer-events-none absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 text-center lg:block">
 <div className="rounded-full border border-white/10 bg-black/20 px-5 py-2 text-[11px] uppercase tracking-[0.24em] text-white/45 backdrop-blur-xl transition-opacity duration-300 group-hover:opacity-0 group-focus:opacity-0">
 Hover to open
 </div>
 </div>
 </div>
 </FadeIn>
 </div>
 </div>
 </div>
 </section>
 {/* TESTIMONIALS - auto-scrolling 3-column grid */}
 <PulseSection variant="tint">
 <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-14">
 <FadeIn>
 <PillTag className="mb-6">Family Stories</PillTag>
 </FadeIn>
 <FadeIn delay={0.05}>
 <h2 className="font-display text-ink text-[clamp(32px,5vw,56px)] leading-[1.05] tracking-[-0.02em]">
 Families who found their way through.
 </h2>
 </FadeIn>
 <FadeIn delay={0.1}>
 <p className="mt-5 text-body text-lg leading-relaxed">
 Real stories from families across Delhi NCR whose loved ones walked into SimranShri
 and walked out changed.
 </p>
 </FadeIn>
 </div>
 <FadeIn delay={0.2}>
 <ScrollingTestimonials testimonials={testimonials} />
 </FadeIn>
 </PulseSection>

 {/* FOUNDER - homepage keeps the founder message and links to the team page */}
 <section className="bg-white py-24 md:py-32 relative overflow-hidden border-t border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <FadeIn>
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
 <div className="lg:col-span-4">
 <div className="relative aspect-[4/5] rounded-card overflow-hidden bg-snow">
 <Image
 src="/team/Geeta-Tewari.png"
 alt="Ms. Geeta Tewari, Founder and Managing Trustee of SimranShri"
 fill
 sizes="(min-width: 1024px) 32vw, 100vw"
 className="object-cover object-top grayscale"
 />
 </div>
 </div>
 <div className="lg:col-span-8">
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-4">
 Founder message
 </div>
 <h2 className="font-display text-[36px] md:text-[48px] leading-[1.05] text-ink mb-6">
 Rehabilitation through love, care, and steady family support.
 </h2>
 <p className="text-[18px] md:text-[19px] leading-[1.75] text-body max-w-3xl">
 Ms. Geeta Tewari founded SimranShri with the belief that recovery needs structure,
 patience, counselling, and family involvement. The centre has supported more than 2,000 families through addiction recovery, counselling, and rehabilitation support.
 </p>
 <div className="mt-8 flex flex-wrap gap-3">
 <Button href="/team" variant="primary" withArrow>
 Meet the Team
 </Button>
 <Button href="/about" variant="secondary">
 Read Our Story
 </Button>
 </div>
 </div>
 </div>
 </FadeIn>
 </div>
 </section>
 {/* CONTACT FORM - request a callback */}
 <section className="bg-snow py-24 md:py-32 border-t border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
 <div className="lg:col-span-5">
 <FadeIn>
 <div className="lg:sticky lg:top-28">
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-4">
 Request a callback
 </div>
 <h2 className="font-display text-4xl md:text-5xl text-ink leading-[1.05] mb-6">
 Leave your number.
 <br />
 <span className="text-teal">We call within 15 minutes.</span>
 </h2>
 <p className="text-[17px] md:text-[18px] leading-[1.7] text-body max-w-md">
 Our admissions counsellor calls back within 15 minutes - confidentially, with
 no pressure. If you&rsquo;d rather speak now, the line is staffed 24/7.
 </p>
 </div>
 </FadeIn>
 </div>
 <div className="lg:col-span-7">
 <FadeIn delay={0.08}>
 <ContactForm source="homepage" />
 </FadeIn>
 </div>
 </div>
 </div>
 </section>

 {/* FAQ - full-width canvas matching other sections */}
 <section className="bg-white py-24 md:py-32 border-t border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <FadeIn>
 <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 md:mb-20">
 <h2 className="font-display text-4xl md:text-5xl text-ink leading-[1.05] max-w-2xl">
 Questions families ask before they call.
 </h2>
 <div className="md:text-right shrink-0">
 <div className="font-mono text-xs uppercase tracking-widest text-muted mb-1">
 FAQ
 </div>
 <div className="font-display text-2xl text-ink">{faqs.length} answers</div>
 </div>
 </div>
 </FadeIn>

 <FadeIn delay={0.1}>
 <FAQ questions={faqs} />
 </FadeIn>
 </div>
 </section>

 {/* LOCATION COVERAGE - coverage polygon + pickup calculator */}
 <section className="bg-snow py-24 md:py-32 border-t border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <FadeIn>
 <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-14">
 <h2 className="font-display text-4xl md:text-5xl text-ink leading-[1.05] max-w-2xl">
 Based in Noida. Pickup from anywhere in North India.
 </h2>
 <div className="md:text-right shrink-0">
 <div className="font-mono text-xs uppercase tracking-widest text-muted mb-1">
 Coverage
 </div>
 <div className="font-display text-2xl text-ink">All of North India</div>
 </div>
 </div>
 </FadeIn>

 <FadeIn delay={0.1}>
 <PickupCalculator />
 </FadeIn>
 </div>
 </section>

 {/* FOOTER CTA - single statement, single CTA, full restraint */}
 <section className="bg-ink text-white relative overflow-hidden">
 <AnimatedBlob />
 <div className="relative max-w-container mx-auto px-5 md:px-6 py-24 md:py-40 text-center">
 <FadeIn>
 <h2 className="font-display text-[clamp(32px,7vw,84px)] leading-[1.05] tracking-[-0.02em] max-w-4xl mx-auto">
 One confidential call.
 <br />
 <span className="text-teal-sage">Everything else follows.</span>
 </h2>
 </FadeIn>

 <FadeIn delay={0.15}>
 <div className="mt-10 md:mt-14">
 <Button href={telLink} variant="white" size="lg" withArrow>
 Call {SITE.phone}
 </Button>
 </div>
 </FadeIn>

 <FadeIn delay={0.25}>
 <p className="mt-8 md:mt-10 text-sm text-white/50 tracking-wide">
 Confidential · Government approved · 24/7
 </p>
 </FadeIn>
 </div>
 </section>
 </>
 );
}
