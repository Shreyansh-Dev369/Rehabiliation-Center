import Link from 'next/link';
import { SITE, telLink } from '@/lib/site';
import { BreadcrumbSchema } from '@/components/SchemaOrg';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import type { rehabCityLandingPages } from '@/lib/rehabilitationCityLandingData';

type CityPage = (typeof rehabCityLandingPages)[number];

export function RehabilitationCityLandingPage({ page }: { page: CityPage }) {
  const canonical = `${SITE.url}/${page.slug}`;
  const breadcrumbItems = [
    { name: 'Home', href: '/' },
    { name: `Rehabilitation Centre in ${page.city}`, href: `/${page.slug}` },
  ];

  const medicalBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'MedicalBusiness',
    name: 'SimranShri Rehabilitation Centre',
    url: SITE.url,
    telephone: '+919958024680',
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.region,
      postalCode: SITE.address.postalCode,
      addressCountry: SITE.address.country,
    },
    areaServed: `${page.city}, Delhi NCR`,
    serviceType: 'De-addiction and Rehabilitation Centre',
  };

  return (
    <>
      <BreadcrumbSchema items={breadcrumbItems} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(medicalBusinessSchema) }} />

      <section className="bg-warm-white pt-12 pb-14 md:pt-16 md:pb-20">
        <div className="max-w-container mx-auto px-5 md:px-6">
          <Breadcrumbs items={breadcrumbItems} />
          <h1 className="mt-6 font-display text-4xl leading-tight text-ink md:text-5xl">
            Rehabilitation Centre in {page.city}
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-body">
            SimranShri supports families searching for a rehabilitation centre in {page.city}. The primary facility is in
            Noida, and admissions are coordinated 24/7 for alcohol and drug de-addiction treatment across Delhi NCR.
          </p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-body">
            Distance from {page.city}: {page.distance}. Typical travel time: {page.travelTime}. {page.localContext}
          </p>
        </div>
      </section>

      <section className="bg-white py-14 md:py-18">
        <div className="max-w-container mx-auto px-5 md:px-6">
          <div className="max-w-4xl space-y-5 text-[17px] leading-8 text-body">
            {page.body.map((paragraph) => (
              <p key={paragraph.slice(0, 48)}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <Link className="rounded-comfortable border border-border-light px-5 py-4 hover:border-teal" href="/">
              Visit Home
            </Link>
            <Link
              className="rounded-comfortable border border-border-light px-5 py-4 hover:border-teal"
              href="/alcohol-addiction-treatment"
            >
              Alcohol Addiction Treatment
            </Link>
            <Link
              className="rounded-comfortable border border-border-light px-5 py-4 hover:border-teal"
              href="/drug-addiction-treatment"
            >
              Drug Addiction Treatment
            </Link>
            <Link
              className="rounded-comfortable border border-border-light px-5 py-4 hover:border-teal"
              href="/family-therapy-addiction-india"
            >
              Family Therapy for Addiction
            </Link>
          </div>

          <div className="mt-10 rounded-card bg-teal-band p-7 text-white">
            <h2 className="font-display text-3xl">Need immediate help for your family?</h2>
            <p className="mt-3 text-white/90">
              Speak with SimranShri admissions at {SITE.phone}. We guide emergency and planned admissions confidentially.
            </p>
            <a className="mt-5 inline-block rounded-full bg-white px-6 py-3 font-medium text-ink" href={telLink}>
              Call {SITE.phone}
            </a>
          </div>
          <p className="mt-5 text-sm text-muted">Canonical URL: {canonical}</p>
        </div>
      </section>
    </>
  );
}

