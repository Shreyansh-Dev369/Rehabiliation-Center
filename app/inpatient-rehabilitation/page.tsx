import type { Metadata } from 'next';
import { ServicePageTemplate } from '@/components/service/ServicePageTemplate';
import { inpatientService as service } from '@/lib/services/inpatient';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: "Inpatient Addiction Treatment | Simranshri Rehab Noida",
  description: "Looking for top inpatient addiction treatment? Simranshri Rehabilitation Centre offers expert, 24/7 care as a leading inpatient rehab centre in Noida. Call today!",
  keywords: ["Inpatient Addiction Treatment", "Inpatient Rehab Centre in Noida"],
  alternates: { canonical: `${SITE.url}/${service.slug}` },
  openGraph: {
    title: "Inpatient Rehab Centre in Noida | Simranshri Rehabilitation Centre",
    description: "Transform your life with expert inpatient addiction treatment at Simranshri Rehabilitation Centre in Noida. Comprehensive, compassionate 24/7 recovery care.",
    url: `${SITE.url}/${service.slug}`,
  },
};

export default function Page() {
 return <ServicePageTemplate service={service} />;
}
