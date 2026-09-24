import type { Metadata } from 'next';
import { ServicePageTemplate } from '@/components/service/ServicePageTemplate';
import { opioidService as service } from '@/lib/services/opioid';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: "Opioid Addiction Treatment in Noida | Simranshri Recovery",
  description: "Overcome addiction at Simranshri Rehabilitation Centre. Premier Opioid Recovery Centre in Noida offering personalized Opioid Addiction Treatment. Start healing today.",
  keywords: ["Opioid Addiction Treatment", "Opioid Recovery Centre in Noida", "Opioid Addiction Treatment in Noida"],
  alternates: { canonical: `${SITE.url}/${service.slug}` },
  openGraph: {
    title: "Opioid Addiction Treatment & Recovery Centre in Noida | Simranshri",
    description: "Reclaim your life with compassionate Opioid Addiction Treatment at Simranshri Rehabilitation Centre—a trusted Opioid Recovery Centre in Noida. Contact us for help.",
    url: `${SITE.url}/${service.slug}`,
  },
};

export default function Page() {
 return <ServicePageTemplate service={service} />;
}
