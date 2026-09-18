import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { BreadcrumbSchema, FAQSchema, MedicalServiceSchema } from '@/components/SchemaOrg';
import { SITE, telLink, waLink } from '@/lib/site';

const PAGE_URL = '/brown-sugar-addiction-treatment';
const PAGE_TITLE = 'Brown Sugar Addiction Treatment | SimranShri Noida';
const PAGE_DESCRIPTION = 'Brown sugar addiction treatment at SimranShri Noida with opioid withdrawal support, counselling, family therapy, admission coordination, and relapse prevention.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: ['brown-sugar-addiction-treatment', 'opioid addiction treatment', 'drug addiction treatment noida', 'de addiction centre noida'],
  alternates: { canonical: `${SITE.url}${PAGE_URL}` },
  openGraph: { title: PAGE_TITLE, description: PAGE_DESCRIPTION, url: `${SITE.url}${PAGE_URL}`, type: 'website' },
};

const breadcrumbs = [
  { name: 'Home', href: '/' },
  { name: 'Treatment', href: '/treatment' },
  { name: PAGE_TITLE.replace(' | SimranShri Noida', ''), href: PAGE_URL },
];

const faqs = [
  { q: 'Is this treated like general drug addiction?', a: 'The care plan starts with a drug addiction assessment, but opioid or prescription-opioid dependence needs substance-specific withdrawal planning, craving work, relapse prevention, and family education.' },
  { q: 'Where does treatment happen?', a: 'Treatment is coordinated at SimranShri Rehabilitation Centre, A 46, Sector 92, Noida. Families from Delhi NCR and other cities can discuss travel and admission support before arrival.' },
  { q: 'Can family members be involved?', a: 'Yes. Family sessions help relatives understand dependence, withdrawal risk, boundaries, admission planning, relapse warning signs, and the aftercare plan after discharge.' },
  { q: 'Can admission be planned quickly?', a: 'Admission timing depends on clinical fit, safety, withdrawal risk, and bed availability. Families can call the 24/7 admissions desk for confidential guidance.' },
];

export default function Page() {
  return (
    <>
      <FAQSchema questions={faqs} />
      <BreadcrumbSchema items={breadcrumbs} />
      <MedicalServiceSchema name={PAGE_TITLE.replace(' | SimranShri Noida', '')} description={PAGE_DESCRIPTION} url={PAGE_URL} />
      <section className="bg-white pt-12 md:pt-16 pb-16 md:pb-20 border-b border-border-light">
        <div className="max-w-container mx-auto px-5 md:px-6">
          <Breadcrumbs items={breadcrumbs} />
          <div className="max-w-3xl mt-6">
            <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-5">Opioid-focused treatment</div>
            <h1 className="font-display text-[clamp(36px,5.5vw,64px)] leading-[1.02] text-ink mb-6">Brown sugar addiction treatment with opioid-focused care.</h1>
            <p className="text-lg md:text-xl text-body leading-relaxed">This page is for families dealing with brown sugar or street heroin dependence, repeated failed attempts to stop, withdrawal fear, secrecy, relapse, or health decline. SimranShri is located at A 46, Sector 92, Noida and provides structured residential care with admission support for families from nearby and outstation cities.</p>
            <div className="mt-8 flex flex-wrap gap-3"><Button href={telLink} variant="primary">Call {SITE.phone}</Button><Button href={waLink('Hi, I need admission guidance for brown-sugar-addiction-treatment.')} variant="secondary">WhatsApp Admissions</Button></div>
          </div>
        </div>
      </section>
      <section className="bg-snow py-16 md:py-20 border-b border-border-light"><div className="max-w-container mx-auto px-5 md:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">{[['Assessment', 'Substance pattern, dose, duration, previous withdrawals, psychiatric history, and family safety are reviewed first.'], ['Treatment options', 'The plan may include withdrawal monitoring, counselling, group therapy, family work, 12-step support, and aftercare.'], ['Admission support', 'The admissions team explains documents, timing, cost, travel, and whether urgent admission is appropriate.'], ['Family role', 'Families learn boundaries, communication, relapse warning signs, and how to support recovery after discharge.']].map(([title, body]) => <Card key={title} hoverable><h2 className="font-display text-xl text-ink mb-3">{title}</h2><p className="text-body leading-relaxed text-sm">{body}</p></Card>)}</div></section>
      <section className="bg-white py-16 md:py-20"><div className="max-w-container mx-auto px-5 md:px-6"><h2 className="font-display text-4xl text-ink mb-6">Related treatment pages</h2><div className="grid grid-cols-1 sm:grid-cols-3 gap-4"><Link className="rounded-card border border-border-light p-5 hover:border-teal" href="/opioid-addiction-treatment">Opioid addiction treatment</Link><Link className="rounded-card border border-border-light p-5 hover:border-teal" href="/drug-addiction-treatment">Drug addiction treatment</Link><Link className="rounded-card border border-border-light p-5 hover:border-teal" href="/drug-withdrawal">Drug withdrawal</Link></div></div></section>
    </>
  );
}
