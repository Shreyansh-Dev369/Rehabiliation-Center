import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { BreadcrumbSchema, FAQSchema, MedicalServiceSchema } from '@/components/SchemaOrg';
import { SITE, telLink, waLink } from '@/lib/site';

export type RehabCityPageData = {
  slug: string;
  city: string;
  distance: string;
  travel: string;
  areas: string;
  audience: string;
};

export function buildRehabCityMetadata(page: RehabCityPageData): Metadata {
  const pageUrl = `/${page.slug}`;
  const title = `Rehab Centre for ${page.city} Families | SimranShri Noida`;
  const description = `Rehabilitation centre guidance for ${page.city} families seeking structured addiction treatment at SimranShri, A 46, Sector 92, Noida. Admission support, family therapy, travel coordination, and aftercare.`;

  return {
    title,
    description,
    keywords: [
      `rehab centre ${page.city.toLowerCase()}`,
      `rehabilitation centre ${page.city.toLowerCase()}`,
      `de addiction centre ${page.city.toLowerCase()}`,
      `nasha mukti kendra ${page.city.toLowerCase()}`,
    ],
    alternates: { canonical: `${SITE.url}${pageUrl}` },
    openGraph: { title, description, url: `${SITE.url}${pageUrl}`, type: 'website' },
  };
}

export function RehabCityPage({ page }: { page: RehabCityPageData }) {
  const pageUrl = `/${page.slug}`;
  const description = `Rehabilitation centre guidance for ${page.city} families seeking structured addiction treatment at SimranShri, A 46, Sector 92, Noida.`;
  const breadcrumbs = [
    { name: 'Home', href: '/' },
    { name: 'Locations', href: '/locations' },
    { name: page.city, href: pageUrl },
  ];

  const faqs = [
    {
      q: `Is SimranShri physically located in ${page.city}?`,
      a: `No. SimranShri's residential facility is located at A 46, Sector 92, Noida. This page is for ${page.city} families planning admission to the Noida facility; we do not claim a physical centre in ${page.city}.`,
    },
    {
      q: 'Who is this page for?',
      a: `This page is for ${page.audience}, especially when alcohol or drug use has led to repeated relapse, withdrawal concern, family conflict, or urgent admission planning.`,
    },
    {
      q: 'What treatment options are available?',
      a: 'Treatment may include assessment, withdrawal monitoring, alcohol treatment, drug treatment, de-addiction counselling, family therapy, group work, 12-step support, relapse prevention, and aftercare planning.',
    },
    {
      q: 'Can travel or admission be coordinated?',
      a: `Yes. The admissions team discusses clinical fit, safety, documents, timing, and travel from ${page.city} before admission to the Noida facility.`,
    },
  ];

  const cards = [
    ['Who this is for', page.audience],
    ['Treatment options', 'Alcohol addiction treatment, drug addiction treatment, withdrawal monitoring, de-addiction counselling, family therapy, inpatient rehabilitation, and relapse prevention.'],
    ['Family role', 'Family members are involved in assessment, admission decisions, therapy sessions, boundaries, visits, discharge planning, and aftercare.'],
    ['Travel coordination', 'The admissions desk helps plan timing, documents, route, safety considerations, and whether urgent or planned admission is appropriate.'],
  ] as const;

  return (
    <>
      <FAQSchema questions={faqs} />
      <BreadcrumbSchema items={breadcrumbs} />
      <MedicalServiceSchema name={`Rehab centre for ${page.city} families`} description={description} url={pageUrl} />

      <section className="bg-white pt-12 md:pt-16 pb-16 md:pb-20 border-b border-border-light">
        <div className="max-w-container mx-auto px-5 md:px-6">
          <Breadcrumbs items={breadcrumbs} />
          <div className="max-w-3xl mt-6">
            <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-5">Location guide</div>
            <h1 className="font-display text-[clamp(36px,5.5vw,64px)] leading-[1.02] text-ink mb-6">
              Rehab centre guidance for {page.city} families.
            </h1>
            <p className="text-lg md:text-xl text-body leading-relaxed">
              SimranShri is located at A 46, Sector 92, Noida. For {page.city} families, the facility is {page.distance}; {page.travel}. This page explains who the programme is for, treatment options, family role, travel coordination, and how admission can be planned without falsely claiming a centre inside {page.city}.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={telLink} variant="primary">Call {SITE.phone}</Button>
              <Button href={waLink(`Hi, I need admission guidance from ${page.city}.`)} variant="secondary">WhatsApp Admissions</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-snow py-16 md:py-20 border-b border-border-light">
        <div className="max-w-container mx-auto px-5 md:px-6 grid grid-cols-1 md:grid-cols-2 gap-5">
          {cards.map(([title, body]) => (
            <Card key={title} hoverable>
              <h2 className="font-display text-2xl text-ink mb-3">{title}</h2>
              <p className="text-body leading-relaxed">{body}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-white py-16 md:py-20 border-b border-border-light">
        <div className="max-w-container mx-auto px-5 md:px-6">
          <h2 className="font-display text-4xl text-ink mb-5">Areas families commonly call from</h2>
          <p className="text-body text-lg leading-relaxed max-w-3xl mb-8">
            Common enquiry areas include {page.areas}. Admission still depends on clinical assessment and bed availability.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Link href="/alcohol-addiction-treatment" className="rounded-card border border-border-light p-5 hover:border-teal">Alcohol treatment</Link>
            <Link href="/drug-addiction-treatment" className="rounded-card border border-border-light p-5 hover:border-teal">Drug treatment</Link>
            <Link href="/locations" className="rounded-card border border-border-light p-5 hover:border-teal">All locations</Link>
          </div>
        </div>
      </section>
    </>
  );
}
