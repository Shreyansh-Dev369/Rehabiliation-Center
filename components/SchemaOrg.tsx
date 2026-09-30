import { SITE } from '@/lib/site';

function JsonLd({ data }: { data: object }) {
 return (
 <script
 type="application/ld+json"
 dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
 />
 );
}

export function OrganizationSchema() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'MedicalBusiness',
    '@id': `${SITE.url}/#organization`,
    name: SITE.name,
    alternateName: ['Simran Shri Rehab', 'SimranShri Nasha Mukti Kendra'],
    url: SITE.url,
    telephone: SITE.phoneRaw,
    email: SITE.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.region,
      postalCode: SITE.address.postalCode,
      addressCountry: SITE.address.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: SITE.geo.lat,
      longitude: SITE.geo.lng,
    },
    hasMap: SITE.gmbShareUrl,
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59',
    },
    priceRange: 'INR',
    medicalSpecialty: 'addiction counselling and rehabilitation',
    availableService: [
      'Alcohol Addiction Treatment',
      'Drug Addiction Treatment',
      'Detox Program',
      'Family Therapy',
      'Alcohol De-Addiction',
      'Drug De-Addiction',
      'Opioid Addiction Treatment',
      'Heroin Addiction Treatment',
      'Cocaine Addiction Treatment',
      'Tobacco Addiction Treatment',
      'Relapse Prevention',
      '12-Step Program',
      'Withdrawal Management',
      'Inpatient Rehabilitation',
      'Outpatient Counselling',
    ],
    hasCredential: 'Government approved centre — UP Health Department',
    foundingDate: SITE.foundingDate,
    areaServed: ['Noida', 'Greater Noida', 'Ghaziabad', 'Delhi', 'Gurugram', 'Faridabad'],
    sameAs: [
      'https://www.facebook.com/simranshri',
      'https://www.instagram.com/simranshri',
    ],
  };
  return <JsonLd data={data} />;
}

export function FAQSchema({ questions }: { questions: { q: string; a: string }[] }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: questions.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
  return <JsonLd data={data} />;
}

export function BreadcrumbSchema({ items }: { items: { name: string; href: string }[] }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${SITE.url}${item.href}`,
    })),
  };
  return <JsonLd data={data} />;
}

export function MedicalServiceSchema({
  name,
  description,
  url,
}: {
  name: string;
  description: string;
  url: string;
}) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'MedicalService',
    name,
    description,
    url: `${SITE.url}${url}`,
    provider: { '@id': `${SITE.url}/#organization` },
  };
  return <JsonLd data={data} />;
}

// MedicalCondition — for clinical pillar pages (e.g. Alcohol Withdrawal
// Syndrome). Emits the condition with its associated clinical signs/symptoms,
// possible complications, and the treating organization.
export function MedicalConditionSchema({
  name,
  description,
  url,
  signsAndSymptoms,
  possibleComplications,
  associatedAnatomy,
}: {
  name: string;
  description: string;
  url: string;
  signsAndSymptoms?: string[];
  possibleComplications?: string[];
  associatedAnatomy?: string;
}) {
  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'MedicalCondition',
    name,
    description,
    url: `${SITE.url}${url}`,
    relevantSpecialty: { '@type': 'MedicalSpecialty', name: 'addiction counselling and rehabilitation' },
    recognizingAuthority: { '@id': `${SITE.url}/#organization` },
  };
  if (signsAndSymptoms && signsAndSymptoms.length) {
    data.signOrSymptom = signsAndSymptoms.map((s) => ({
      '@type': 'MedicalSignOrSymptom',
      name: s,
    }));
  }
  if (possibleComplications && possibleComplications.length) {
    data.possibleComplication = possibleComplications;
  }
  if (associatedAnatomy) {
    data.associatedAnatomy = { '@type': 'AnatomicalStructure', name: associatedAnatomy };
  }
  return <JsonLd data={data} />;
}

// MedicalWebPage — for pillar hubs that span multiple conditions or are
// reference content rather than a single condition.
export function MedicalWebPageSchema({
  name,
  description,
  url,
  audience = 'Patient',
  about,
  reviewedBy,
  lastReviewedISO,
}: {
  name: string;
  description: string;
  url: string;
  audience?: 'Patient' | 'Family' | 'Clinician';
  about?: string;
  reviewedBy?: { name: string; role: string };
  lastReviewedISO?: string;
}) {
  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    name,
    description,
    url: `${SITE.url}${url}`,
    audience: { '@type': 'MedicalAudience', audienceType: audience },
    isPartOf: { '@id': `${SITE.url}/#organization` },
  };
  if (about) data.about = about;
  if (reviewedBy) {
    data.reviewedBy = {
      '@type': 'Person',
      name: reviewedBy.name,
      jobTitle: reviewedBy.role,
      worksFor: { '@id': `${SITE.url}/#organization` },
    };
  }
  if (lastReviewedISO) data.lastReviewed = lastReviewedISO;
  return <JsonLd data={data} />;
}
