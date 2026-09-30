import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { BreadcrumbSchema, FAQSchema } from '@/components/SchemaOrg';
import { SITE, telLink, waLink } from '@/lib/site';

const PAGE_URL = '/services';

export const metadata: Metadata = {
  title: 'Services | SimranShri Rehabilitation Centre',
  description: 'A clear overview of residential rehabilitation, detox support, counselling, family therapy, aftercare, and city admission support at SimranShri Noida.',
  alternates: { canonical: `${SITE.url}${PAGE_URL}` },
  openGraph: { title: 'Services | SimranShri Rehabilitation Centre', description: 'A clear overview of residential rehabilitation, detox support, counselling, family therapy, aftercare, and city admission support at SimranShri Noida.', url: `${SITE.url}${PAGE_URL}`, type: 'website' },
};

const breadcrumbs = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: PAGE_URL },
];

const faqs = [
  { q: 'Where is SimranShri located?', a: 'SimranShri is located at A 46, Sector 92, Noida, Uttar Pradesh 201304. The facility serves families from Delhi NCR and other North India cities through planned admission coordination.' },
  { q: 'Can families coordinate admission from another city?', a: 'Yes. The admissions team discusses urgency, substance use, withdrawal risk, documents, travel timing, and family role before planning admission to the Noida facility.' },
  { q: 'Who should call SimranShri?', a: 'Patients, spouses, parents, adult children, employers, or referring professionals can call when alcohol or drug use is causing loss of control, withdrawal, relapse, family conflict, or safety concerns.' },
];

const links = [
  { href: '/alcohol-addiction-treatment', label: 'Alcohol treatment' },
  { href: '/drug-addiction-treatment', label: 'Drug treatment' },
  { href: '/detox-program-india', label: 'Detox planning' },
  { href: '/de-addiction-counselling', label: 'Counselling' },
  { href: '/locations', label: 'Locations served' },
  { href: '/contact', label: 'Contact admissions' },
];

export default function Page() {
  return (
    <>
      <FAQSchema questions={faqs} />
      <BreadcrumbSchema items={breadcrumbs} />
      <section className="bg-white pt-12 md:pt-16 pb-16 md:pb-20 border-b border-border-light">
        <div className="max-w-container mx-auto px-5 md:px-6">
          <Breadcrumbs items={breadcrumbs} />
          <div className="max-w-3xl mt-6">
            <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-5">Services</div>
            <h1 className="font-display text-[clamp(36px,5.5vw,64px)] leading-[1.02] text-ink mb-6">Addiction treatment services at SimranShri</h1>
            <p className="text-lg md:text-xl text-body leading-relaxed">SimranShri provides structured addiction treatment from A 46, Sector 92, Noida. Families use this page to choose the right starting point: alcohol treatment, drug treatment, detox planning, de-addiction counselling, family therapy, inpatient rehabilitation, or relapse prevention.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={telLink} variant="primary">Call {SITE.phone}</Button>
              <Button href={waLink('Hi, I need guidance from SimranShri.')} variant="secondary">WhatsApp Admissions</Button>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-snow py-16 md:py-20 border-b border-border-light">
        <div className="max-w-container mx-auto px-5 md:px-6 grid grid-cols-1 md:grid-cols-3 gap-5">
          {[['Who it is for', 'Families comparing structured addiction care, admission support, and practical next steps.'], ['Treatment options', 'Alcohol treatment, drug treatment, withdrawal monitoring, counselling, family therapy, relapse prevention, and inpatient rehabilitation.'], ['Family role', 'Families are guided on communication, boundaries, admission logistics, visits, aftercare, and warning signs after discharge.']].map(([title, body]) => (
            <Card key={title} hoverable><h2 className="font-display text-2xl text-ink mb-3">{title}</h2><p className="text-body leading-relaxed">{body}</p></Card>
          ))}
        </div>
      </section>
      <section className="bg-white py-16 md:py-20">
        <div className="max-w-container mx-auto px-5 md:px-6">
          <h2 className="font-display text-4xl text-ink mb-8">Useful next pages</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {links.map((item) => <Link key={item.href} href={item.href} className="rounded-card border border-border-light p-5 text-ink hover:border-teal hover:text-teal transition-colors">{item.label}</Link>)}
          </div>
        </div>
      </section>
    </>
  );
}

