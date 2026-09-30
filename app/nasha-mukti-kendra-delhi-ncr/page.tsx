import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { FAQ } from '@/components/FAQ';
import { LabelTag } from '@/components/LabelTag';
import { Section } from '@/components/Section';
import { BreadcrumbSchema, FAQSchema, MedicalServiceSchema } from '@/components/SchemaOrg';
import { SITE, telLink, waLink } from '@/lib/site';

const PAGE_URL = '/nasha-mukti-kendra-delhi-ncr';
const PAGE_TITLE = "Best Nasha Mukti Kendra in NCR & Delhi | Simranshri Rehab Centre";
const PAGE_DESCRIPTION = "Looking for a top Nasha Mukti Kendra in Delhi NCR? Simranshri Rehabilitation Centre provides personalized addiction recovery, counseling, & detox services.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: ["Nasha Mukti Kendra", "Nasha Mukti Kendra in Delhi Ncr", "Nasha Mukti Kendra in Ncr"],
  alternates: { canonical: `${SITE.url}${PAGE_URL}` },
  openGraph: {
    title: "Simranshri Rehabilitation Centre | Top Nasha Mukti Kendra in Delhi NCR",
    description: "Discover hope and holistic healing at Simranshri Rehabilitation Centre, the leading Nasha Mukti Kendra serving Delhi and the NCR region.",
    url: `${SITE.url}${PAGE_URL}`,
    type: 'website',
    images: [{ url: '/simranshri/Entrance.png', alt: 'SimranShri nasha mukti kendra in Noida serving Delhi NCR' }],
  },
};

const breadcrumbs = [
 { name: 'Home', href: '/' },
 { name: 'Treatment', href: '/treatment' },
 { name: 'Nasha Mukti Kendra Delhi NCR', href: PAGE_URL },
];

const faqs = [
 {
 q: 'Is SimranShri a nasha mukti kendra in Delhi NCR?',
 a: 'Yes. SimranShri is a Government approved nasha mukti kendra and rehabilitation centre based in Sector 92, Noida, serving families across Delhi NCR with admission pickup, withdrawal monitoring, residential treatment, family therapy, and aftercare.',
 },
 {
 q: 'Do you provide pickup from Delhi, Ghaziabad, Gurugram, and Faridabad?',
 a: 'Yes. The admissions team coordinates planned and emergency pickup across Delhi NCR, including Delhi, Noida, Greater Noida, Ghaziabad, Gurugram, and Faridabad.',
 },
 {
 q: 'What addictions are treated?',
 a: 'The centre treats alcohol addiction, drug addiction, opioid and heroin/smack addiction, cocaine addiction, prescription drug dependency, tobacco addiction, and poly-substance addiction. Detox is clinically supervised where clinically indicated.',
 },
 {
 q: 'How is SimranShri different from a basic nasha mukti kendra?',
 a: 'Many basic centres focus on isolation or peer support alone. SimranShri combines the nasha mukti framework with psychiatrist-led assessment, substance-specific detox, individual counselling, group therapy, family therapy, 12-step support, and a clear discharge guidance.',
 },
 {
 q: 'Is treatment confidential?',
 a: 'Yes. Calls, assessments, admission records, therapy notes, and family conversations are handled confidentially and are not shared outside the clinical team without appropriate consent.',
 },
 {
 q: 'How quickly can admission happen?',
 a: 'Planned admissions usually happen within 24 to 48 hours after the initial call. Emergency admissions may be coordinated the same day when clinically and logistically appropriate.',
 },
];

const treatments = [
 { title: 'Alcohol Addiction Treatment', href: '/alcohol-addiction-treatment' },
 { title: 'Drug Addiction Treatment', href: '/drug-addiction-treatment' },
 { title: 'withdrawal monitoring Centre in India', href: '/detox-program-india' },
 { title: 'Heroin and Smack Addiction Treatment', href: '/heroin-smack-addiction-treatment' },
 { title: 'Cocaine Addiction Treatment', href: '/cocaine-addiction-treatment' },
 { title: 'Family Therapy for Addiction', href: '/family-therapy-addiction-india' },
 { title: 'Relapse Prevention', href: '/relapse-prevention-aftercare-india' },
 { title: 'De-Addiction Counselling', href: '/de-addiction-counselling' },
];

const areas = [
 'Delhi',
 'Noida',
 'Greater Noida',
 'Ghaziabad',
 'Faridabad',
 'Gurugram',
 'East Delhi',
 'South Delhi',
 'Central Delhi',
 'Indirapuram',
 'Vaishali',
 'Dwarka',
];

export default function NashaMuktiKendraDelhiNcrPage() {
 return (
 <>
 <FAQSchema questions={faqs} />
 <BreadcrumbSchema items={breadcrumbs} />
 <MedicalServiceSchema
 name="Nasha Mukti Kendra in Delhi NCR"
 description={PAGE_DESCRIPTION}
 url={PAGE_URL}
 />

 <section className="bg-warm-white pt-12 md:pt-16 pb-16 md:pb-20">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <Breadcrumbs items={breadcrumbs} />
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
 <div className="lg:col-span-7">
 <LabelTag className="block mb-6">Delhi NCR - Noida - 24/7 admissions</LabelTag>
 <h1 className="font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-tight text-ink mb-6">
 Nasha Mukti Kendra in Delhi NCR with withdrawal monitoring and family-led recovery.
 </h1>
 <p className="text-lg md:text-xl text-body leading-relaxed max-w-2xl mb-8">
 SimranShri serves Delhi NCR families from its Government approved Noida facility.
 The programme combines clinical supervision, structured counselling, 12-step recovery,
 family therapy, and aftercare, so treatment does not stop at detox.
 </p>
 <div className="flex flex-wrap gap-3">
 <Button href={telLink} variant="primary">Call {SITE.phone}</Button>
 <Button href={waLink('Hi, I need help from a nasha mukti kendra in Delhi NCR.')} variant="secondary">
 WhatsApp Admissions
 </Button>
 </div>
 </div>
 <div className="lg:col-span-5">
 <Card variant="trust">
 <LabelTag className="block mb-4">Government approved care</LabelTag>
 <h2 className="font-display text-2xl text-ink mb-4">
 More than a basic de-addiction centre.
 </h2>
 <p className="text-body leading-relaxed mb-5">
 Families choose SimranShri when they need verifiable credentials, clinical
 oversight, privacy, and a recovery plan that includes the home environment.
 </p>
 <address className="not-italic text-sm text-body leading-relaxed">
 {SITE.address.street}, {SITE.address.city}, {SITE.address.region} {SITE.address.postalCode}
 <br />
 Admissions: <a href={telLink} className="text-teal hover:underline">{SITE.phone}</a>
 </address>
 </Card>
 </div>
 </div>
 </div>
 </section>

 <Section variant="white">
 <LabelTag className="block mb-4">Treatment scope</LabelTag>
 <h2 className="font-display text-4xl md:text-5xl text-ink mb-5 tracking-tight max-w-3xl">
 Addiction treatment for alcohol, drugs, detox, and relapse prevention.
 </h2>
 <p className="text-lg text-body max-w-3xl mb-10 leading-relaxed">
 A safe nasha mukti programme starts with assessment. Alcohol withdrawal can involve
 seizures or delirium tremens; opioid withdrawal requires a different protocol; cocaine
 recovery needs craving and relapse planning. SimranShri does not use one generic process
 for every patient.
 </p>
 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
 {treatments.map((item) => (
 <Link key={item.href} href={item.href} className="group">
 <Card hoverable>
 <h3 className="font-display text-lg text-ink group-hover:text-teal transition-colors">
 {item.title}
 </h3>
 </Card>
 </Link>
 ))}
 </div>
 </Section>

 <Section variant="snow">
 <LabelTag className="block mb-4">Local relevance</LabelTag>
 <h2 className="font-display text-4xl md:text-5xl text-ink mb-5 tracking-tight max-w-3xl">
 Serving families across Delhi NCR from Sector 92, Noida.
 </h2>
 <p className="text-lg text-body max-w-3xl mb-10 leading-relaxed">
 The Noida location keeps families close enough for therapy and admissions coordination,
 while giving the patient distance from the peer settings and routines that often sustain
 substance use in Delhi NCR.
 </p>
 <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
 {areas.map((area) => (
 <div key={area} className="rounded-comfortable border border-border-light px-4 py-3 text-sm text-ink text-center bg-white">
 {area}
 </div>
 ))}
 </div>
 </Section>

 <Section variant="white">
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
 <div className="lg:col-span-4">
 <LabelTag className="block mb-4">FAQ</LabelTag>
 <h2 className="font-display text-4xl md:text-5xl text-ink tracking-tight">
 Questions families ask before admission.
 </h2>
 </div>
 <div className="lg:col-span-8">
 <FAQ questions={faqs} />
 </div>
 </div>
 </Section>

 <section className="bg-teal-band text-white py-20 md:py-24">
 <div className="max-w-container mx-auto px-5 md:px-6 text-center">
 <h2 className="font-display text-4xl md:text-5xl tracking-tight mb-6 max-w-3xl mx-auto">
 Start with a confidential admissions call.
 </h2>
 <p className="text-lg text-white/80 max-w-2xl mx-auto mb-10">
 The team will explain clinical fit, pickup, cost, documents, and next steps without pressure.
 </p>
 <div className="flex flex-wrap gap-3 justify-center">
 <Button href={telLink} variant="white">Call {SITE.phone}</Button>
 <Button href={waLink('Hi, I want admission guidance for Delhi NCR nasha mukti treatment.')} variant="white">
 WhatsApp Now
 </Button>
 </div>
 </div>
 </section>
 </>
 );
}
