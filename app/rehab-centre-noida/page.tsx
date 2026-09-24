import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { LabelTag } from '@/components/LabelTag';
import { Section } from '@/components/Section';
import { FAQ } from '@/components/FAQ';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { FAQSchema, BreadcrumbSchema } from '@/components/SchemaOrg';
import { SITE, telLink, waLink } from '@/lib/site';

const PAGE_URL = '/rehab-centre-noida';
const PAGE_TITLE = "Best Rehab Centre in Noida | Simranshri Rehabilitation Centre";
const PAGE_DESCRIPTION = "Looking for the best rehab centre in Noida? Simranshri Rehabilitation Centre offers expert drug and alcohol rehab programs for long-term recovery. Call today.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: ["Rehab Centre in Noida", "Best Rehab Centre Noida", "Drug Rehab Centre Noida", "Alcohol Rehab Centre Noida"],
  alternates: { canonical: `${SITE.url}${PAGE_URL}` },
  openGraph: {
    title: "Top Drug & Alcohol Rehab Centre in Noida | Simranshri",
    description: "Reclaim your life with Noida's trusted rehabilitation centre. Specialized treatment for drug and alcohol addiction at Simranshri Rehabilitation Centre.",
    url: `${SITE.url}${PAGE_URL}`,
  },
};

const localAreas = [
 'Sector 62',
 'Sector 18',
 'Sector 63',
 'Sector 50',
 'Sector 76',
 'Sector 137',
 'Sector 150',
 'Greater Noida',
 'Noida Extension',
 'Sector 92',
 'Sector 100',
 'Sector 128',
];

const whyNoida = [
 {
 title: 'Central to Delhi NCR',
 body: 'Located in Sector 92, our facility is accessible from Delhi, Gurugram, Faridabad, Ghaziabad, and Greater Noida — typically a 30–60 minute drive from most NCR neighbourhoods.',
 },
 {
 title: 'Quiet residential setting',
 body: 'Sector 92 offers a calm, residential environment — essential for the stabilisation phase of recovery. Patients are away from the noise and triggers of the inner city.',
 },
 {
 title: 'Full clinical supervision structure',
 body: 'Noida provides access to diagnostic labs, specialist consultations, and emergency clinical services when required — a practical advantage over more remote rehabilitation facilities.',
 },
 {
 title: 'Family accessibility',
 body: 'The Delhi NCR location means families can attend structured therapy sessions without the logistical burden of long-distance travel — which matters across a 3 to 6 month treatment cycle.',
 },
];

const serviceHighlights = [
 { title: 'Alcohol Addiction Treatment', href: '/alcohol-addiction-treatment' },
 { title: 'Drug Addiction Treatment', href: '/drug-addiction-treatment' },
 { title: 'withdrawal monitoring Program', href: '/detox-program-india' },
 { title: 'De-Addiction Counselling', href: '/de-addiction-counselling' },
 { title: 'Family Therapy', href: '/family-therapy-addiction-india' },
 { title: 'Relapse Prevention & Aftercare', href: '/relapse-prevention-aftercare-india' },
];

const faqs = [
 {
 q: 'Where is SimranShri located in Noida?',
 a: 'SimranShri Rehabilitation Centre is located at A-46, Sector 92, Noida, Uttar Pradesh 201304. We are approximately 30 minutes from central Delhi and easily accessible from Gurugram, Faridabad, and Ghaziabad.',
 },
 {
 q: 'Do you provide pickup services from across Delhi NCR?',
 a: 'Yes. Our admissions team arranges pickup from anywhere in Delhi NCR — Delhi, Gurugram, Faridabad, Ghaziabad, Greater Noida, and beyond. Pickup is coordinated during the planned admission process.',
 },
 {
 q: 'Is SimranShri a government-registered rehabilitation centre?',
 a: 'Yes. SimranShri is approved by the Uttar Pradesh Government Department as per applicable norms. Registration details are available on request during the admissions process.',
 },
 {
 q: 'How does Noida compare to other rehab locations?',
 a: 'Noida combines a quiet residential setting (Sector 92) with full access to clinical supervision structure and easy family visitation. This makes it particularly suitable for families across Delhi NCR who need structured treatment without the remoteness of hill-station rehabilitation facilities.',
 },
 {
 q: 'What is the cost of rehabilitation in Noida at SimranShri?',
 a: 'Residential programs start at available after assessment. The exact fee depends on room type, program duration, and clinical requirements identified during the initial assessment.',
 },
 {
 q: 'Can I visit the centre before admitting a family member?',
 a: 'Yes. Pre-admission visits are welcomed and often recommended. Call our admissions desk to schedule a visit — we walk families through the facility, introduce the clinical team, and answer every question.',
 },
];

const breadcrumbItems = [
 { name: 'Home', href: '/' },
 { name: 'Locations', href: '/locations' },
 { name: 'Rehab Centre Noida', href: PAGE_URL },
];

export default function NoidaPage() {
 return (
 <>
 <FAQSchema questions={faqs} />
 <BreadcrumbSchema items={breadcrumbItems} />

 {/* HERO */}
 <section className="bg-warm-white pt-12 md:pt-16 pb-16 md:pb-20">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <Breadcrumbs items={breadcrumbItems} />
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
 <div className="lg:col-span-7">
 <LabelTag className="block mb-6">Noida · Sector 92 · Delhi NCR</LabelTag>
 <h1 className="font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-tight text-ink mb-6">
 Rehabilitation centre in Noida — for families across Delhi NCR.
 </h1>
 <p className="text-lg md:text-xl text-body leading-relaxed max-w-2xl mb-8">
 SimranShri is a Government approved alcohol and drug rehabilitation centre based
 in Sector 92, Noida. We serve families across Delhi, Gurugram, Faridabad,
 Ghaziabad, Greater Noida, and the wider NCR region.
 </p>
 <div className="flex flex-wrap gap-3">
 <Button href={telLink} variant="primary">
 Call Admissions ({SITE.phone})
 </Button>
 <Button href={waLink('Hi, I need help from a rehab centre in Noida.')} variant="secondary">
 WhatsApp Now
 </Button>
 </div>
 </div>
 <div className="lg:col-span-5">
 <Card variant="trust">
 <LabelTag className="block mb-4">Our Address</LabelTag>
 <address className="not-italic font-display text-xl text-ink leading-relaxed mb-5">
 {SITE.address.street}
 <br />
 {SITE.address.city}, {SITE.address.region}
 <br />
 {SITE.address.postalCode}
 </address>
 <div className="pt-5 border-t border-border-cool space-y-2 text-sm text-body">
 <div>
 <span className="text-muted">Phone: </span>
 <a href={telLink} className="text-teal hover:underline">
 {SITE.phone}
 </a>
 </div>
 <div>
 <span className="text-muted">Email: </span>
 <a href={`mailto:${SITE.email}`} className="text-teal hover:underline">
 {SITE.email}
 </a>
 </div>
 <div>
 <span className="text-muted">Hours: </span>
 Admissions desk 24×7
 </div>
 </div>
 </Card>
 </div>
 </div>
 </div>
 </section>

 {/* WHY NOIDA */}
 <Section variant="white">
 <LabelTag className="block mb-4">Why Noida</LabelTag>
 <h2 className="font-display text-4xl md:text-5xl text-ink mb-4 tracking-tight max-w-3xl">
 Why Noida is the right location for structured addiction treatment.
 </h2>
 <p className="text-lg text-body max-w-2xl mb-12 leading-relaxed">
 Choosing the right rehabilitation location matters — it affects family accessibility,
 the quality of clinical supervision structure, and the environment your loved one recovers in.
 </p>
 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
 {whyNoida.map((item) => (
 <Card key={item.title} variant="trust" hoverable>
 <h3 className="font-display text-xl text-ink mb-3">{item.title}</h3>
 <p className="text-body leading-relaxed text-[15px]">{item.body}</p>
 </Card>
 ))}
 </div>
 </Section>

 {/* SERVICE HIGHLIGHTS */}
 <Section variant="snow">
 <LabelTag className="block mb-4">Treatment Programs</LabelTag>
 <h2 className="font-display text-4xl md:text-5xl text-ink mb-12 tracking-tight max-w-3xl">
 Full-spectrum addiction treatment available in Noida.
 </h2>
 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
 {serviceHighlights.map((s) => (
 <Link key={s.href} href={s.href} className="group">
 <Card hoverable>
 <h3 className="font-display text-xl text-ink mb-3">{s.title}</h3>
 <span className="text-teal text-sm group-hover:underline">Learn more →</span>
 </Card>
 </Link>
 ))}
 </div>
 </Section>

 {/* AREAS SERVED */}
 <Section variant="white">
 <LabelTag className="block mb-4">Areas Served</LabelTag>
 <h2 className="font-display text-4xl md:text-5xl text-ink mb-4 tracking-tight max-w-3xl">
 Serving families across Noida and Delhi NCR.
 </h2>
 <p className="text-lg text-body max-w-2xl mb-10 leading-relaxed">
 Families from across the following areas typically travel to SimranShri for admissions,
 family therapy sessions, and aftercare follow-ups. Our pickup service covers all of
 Delhi NCR.
 </p>
 <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
 {localAreas.map((area) => (
 <div
 key={area}
 className="rounded-comfortable border border-border-light px-4 py-3 text-sm text-ink text-center"
 >
 {area}
 </div>
 ))}
 </div>
 </Section>

 {/* MID-PAGE CTA */}
 <section className="bg-teal-band text-white py-16 md:py-20">
 <div className="max-w-container mx-auto px-5 md:px-6 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
 <div>
 <LabelTag light className="block mb-4">
 24×7 Admissions
 </LabelTag>
 <h2 className="font-display text-4xl md:text-5xl tracking-tight">
 Speak to our Noida admissions team.
 </h2>
 </div>
 <div className="flex flex-wrap gap-3 md:justify-end">
 <Button href={telLink} variant="white">
 Call {SITE.phone}
 </Button>
 <Button href={waLink()} variant="white">
 WhatsApp Now
 </Button>
 </div>
 </div>
 </section>

 {/* FAQ */}
 <Section variant="snow">
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
 <div className="lg:col-span-4">
 <LabelTag className="block mb-4">FAQ</LabelTag>
 <h2 className="font-display text-4xl md:text-5xl text-ink tracking-tight">
 Questions about our Noida facility.
 </h2>
 </div>
 <div className="lg:col-span-8">
 <FAQ questions={faqs} />
 </div>
 </div>
 </Section>

 {/* FOOTER CTA */}
 <section className="bg-teal-band text-white py-20 md:py-24">
 <div className="max-w-container mx-auto px-5 md:px-6 text-center">
 <h2 className="font-display text-4xl md:text-5xl tracking-tight mb-6 max-w-3xl mx-auto">
 Ready to visit our Noida centre?
 </h2>
 <p className="text-lg text-white/80 max-w-2xl mx-auto mb-10">
 Call to schedule a visit or start a confidential admissions conversation.
 </p>
 <div className="flex flex-wrap gap-3 justify-center">
 <Button href={telLink} variant="white">
 Call {SITE.phone}
 </Button>
 <Button href={waLink()} variant="white">
 WhatsApp Now
 </Button>
 </div>
 </div>
 </section>
 </>
 );
}
