import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { BreadcrumbSchema, FAQSchema, MedicalServiceSchema } from '@/components/SchemaOrg';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { FAQ } from '@/components/FAQ';
import { LabelTag } from '@/components/LabelTag';
import { Section } from '@/components/Section';
import { SITE, telLink, waLink } from '@/lib/site';
import { getLongTailPage, getLongTailSlugs } from '@/lib/seo/longtail';

type Params = { params: { slug: string } };

export const dynamicParams = true;

export function generateStaticParams() {
 return getLongTailSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: Params): Metadata {
 const page = getLongTailPage(params.slug);
 if (!page) return { title: 'Page not found' };

 return {
 title: page.title,
 description: page.description,
 keywords: [
 page.keyword.toLowerCase(),
 `${page.cluster.serviceName} ${page.city.name}`.toLowerCase(),
 `rehab centre ${page.city.name}`.toLowerCase(),
 `nasha mukti kendra ${page.city.name}`.toLowerCase(),
 `de addiction centre ${page.city.name}`.toLowerCase(),
 ],
 alternates: { canonical: `${SITE.url}/${page.slug}` },
 openGraph: {
 title: page.title,
 description: page.description,
 url: `${SITE.url}/${page.slug}`,
 type: 'website',
 images: [{ url: '/simranshri/Entrance.png', alt: `${page.keyword} at SimranShri` }],
 },
 twitter: {
 card: 'summary_large_image',
 title: page.title,
 description: page.description,
 images: ['/simranshri/Entrance.png'],
 },
 };
}

export default function LongTailPage({ params }: Params) {
 const page = getLongTailPage(params.slug);
 if (!page) notFound();

 const breadcrumbs = [
 { name: 'Home', href: '/' },
 { name: 'Treatment', href: '/treatment' },
 { name: page.cluster.label, href: page.cluster.basePage },
 { name: page.city.name, href: `/${page.slug}` },
 ];

 const nearbyLinks = getLongTailSlugs().filter((slug) => slug !== page.slug && slug.endsWith(`-${page.city.slug}`)).slice(0, 6);

 return (
 <>
 <FAQSchema questions={page.faqs} />
 <BreadcrumbSchema items={breadcrumbs} />
 <MedicalServiceSchema
 name={page.keyword}
 description={page.description}
 url={`/${page.slug}`}
 />

 <section className="bg-warm-white pt-12 md:pt-16 pb-16 md:pb-20">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <Breadcrumbs items={breadcrumbs} />
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
 <div className="lg:col-span-7">
 <LabelTag className="block mb-6">
 {page.city.name} - {page.cluster.label} - Confidential admissions
 </LabelTag>
 <h1 className="font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-tight text-ink mb-6">
 {page.h1}
 </h1>
 <p className="text-lg md:text-xl text-body leading-relaxed max-w-2xl mb-8">
 SimranShri serves {page.city.name} families from its Government approved
 rehabilitation centre in Sector 92, Noida. The programme is built for families
 seeking {page.cluster.intent}, with clear admission guidance and family involvement.
 </p>
 <div className="flex flex-wrap gap-3">
 <Button href={telLink} variant="primary">Call {SITE.phone}</Button>
 <Button href={waLink(`Hi, I need help with ${page.keyword}.`)} variant="secondary">
 WhatsApp Admissions
 </Button>
 </div>
 </div>
 <div className="lg:col-span-5">
 <Card variant="trust">
 <LabelTag className="block mb-4">Location clarity</LabelTag>
 <h2 className="font-display text-2xl text-ink mb-4">
 Serving {page.city.name} from Noida.
 </h2>
 <p className="text-body leading-relaxed mb-5">
 The facility is {page.city.distance}; {page.city.travelTime}. {page.city.pickup}.
 This is residential care, so distance, privacy, clinical quality, and family
 access should be weighed together.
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
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
 <div className="lg:col-span-5">
 <LabelTag className="block mb-4">How treatment works</LabelTag>
 <h2 className="font-display text-4xl md:text-5xl text-ink mb-5 tracking-tight">
 {page.cluster.label} should be specific to the substance and family situation.
 </h2>
 <p className="text-lg text-body leading-relaxed">
 The first step is a confidential assessment: what is being used, how often, current
 clinical risk, previous treatment attempts, family safety, and willingness for
 admission. From there, the team decides whether detox, residential treatment,
 counselling, or aftercare is the right starting point.
 </p>
 </div>
 <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-5">
 {[
 ['Assessment', 'Substance pattern, withdrawal risk, health history, psychiatric history, and family urgency are reviewed before admission.'],
 ['Clinical plan', page.cluster.method],
 ['Family role', 'Family members are guided on communication, boundaries, enabling patterns, visit expectations, and post-discharge relapse warning signs.'],
 ['Aftercare', 'Recovery planning includes follow-up, AA/NA linkage where useful, family check-ins, and re-admission guidance if warning signs return.'],
 ].map(([title, body]) => (
 <Card key={title} hoverable>
 <h3 className="font-display text-xl text-ink mb-3">{title}</h3>
 <p className="text-body leading-relaxed text-[15px]">{body}</p>
 </Card>
 ))}
 </div>
 </div>
 </Section>

 <Section variant="snow">
 <LabelTag className="block mb-4">Local relevance</LabelTag>
 <h2 className="font-display text-4xl md:text-5xl text-ink mb-5 tracking-tight max-w-3xl">
 Why {page.city.name} families use a Noida residential programme.
 </h2>
 <p className="text-lg text-body max-w-3xl mb-10 leading-relaxed">
 For many families, the best centre is not simply the nearest one. {page.city.angle}. The
 goal is to create a safe break from active addiction while keeping the family involved
 enough for therapy and discharge planning.
 </p>
 <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
 {page.city.localAreas.map((area) => (
 <div key={area} className="rounded-comfortable border border-border-light px-4 py-3 text-sm text-ink text-center bg-white">
 {area}
 </div>
 ))}
 </div>
 </Section>

 <Section variant="white">
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
 <div className="lg:col-span-4">
 <LabelTag className="block mb-4">clinical caution</LabelTag>
 <h2 className="font-display text-4xl md:text-5xl text-ink tracking-tight">
 A careful admission is safer than a rushed promise.
 </h2>
 </div>
 <div className="lg:col-span-8">
 <Card variant="trust">
 <p className="text-lg text-body leading-relaxed mb-6">{page.cluster.riskNote}</p>
 <p className="text-body leading-relaxed">
 If there is confusion, aggression, overdose risk, seizures, severe withdrawal,
 suicidal thoughts, or a major health condition, call emergency clinical services
 first. SimranShri can guide admission planning, but crisis safety comes first.
 </p>
 </Card>
 </div>
 </div>
 </Section>

 <Section variant="snow">
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
 <div className="lg:col-span-4">
 <LabelTag className="block mb-4">FAQ</LabelTag>
 <h2 className="font-display text-4xl md:text-5xl text-ink tracking-tight">
 Questions about {page.keyword}.
 </h2>
 </div>
 <div className="lg:col-span-8">
 <FAQ questions={page.faqs} />
 </div>
 </div>
 </Section>

 <Section variant="white">
 <LabelTag className="block mb-4">Related care</LabelTag>
 <h2 className="font-display text-4xl md:text-5xl text-ink mb-10 tracking-tight max-w-3xl">
 Useful next pages for {page.city.name} families.
 </h2>
 <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
 {page.cluster.related.map((item) => (
 <Link key={item.href} href={item.href} className="group">
 <Card hoverable>
 <h3 className="font-display text-xl text-ink group-hover:text-teal transition-colors">
 {item.title}
 </h3>
 </Card>
 </Link>
 ))}
 </div>
 <div className="mt-8 flex flex-wrap gap-2">
 {nearbyLinks.map((slug) => {
 const relatedPage = getLongTailPage(slug);
 if (!relatedPage) return null;
 return (
 <Link
 key={slug}
 href={`/${slug}`}
 className="rounded-full border border-border-light px-4 py-2 text-sm text-ink hover:border-teal hover:text-teal transition-colors"
 >
 {relatedPage.cluster.label} in {page.city.name}
 </Link>
 );
 })}
 </div>
 </Section>

 <section className="bg-teal-band text-white py-20 md:py-24">
 <div className="max-w-container mx-auto px-5 md:px-6 text-center">
 <h2 className="font-display text-4xl md:text-5xl tracking-tight mb-6 max-w-3xl mx-auto">
 Talk to admissions before the situation escalates.
 </h2>
 <p className="text-lg text-white/80 max-w-2xl mx-auto mb-10">
 The call is confidential. The team will explain clinical fit, admission timing, cost,
 travel, documents, and family involvement.
 </p>
 <div className="flex flex-wrap gap-3 justify-center">
 <Button href={telLink} variant="white">Call {SITE.phone}</Button>
 <Button href={waLink(`Hi, I want admission guidance for ${page.keyword}.`)} variant="white">
 WhatsApp Now
 </Button>
 </div>
 </div>
 </section>
 </>
 );
}
