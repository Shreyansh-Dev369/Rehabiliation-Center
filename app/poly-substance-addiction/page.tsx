import type { Metadata } from 'next';
import { ServicePageTemplate } from '@/components/service/ServicePageTemplate';
import { polySubstanceService as service } from '@/lib/services/poly-substance';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: "Poly Substance Addiction Treatment in Noida | Simranshri",
  description: "Get expert poly substance addiction treatment in Noida at Simranshri Rehabilitation Centre. We offer personalized care & 24/7 support. Call today!",
  keywords: ["Poly Substance Addiction Treatment", "Poly Substance Addiction Treatment in Noida"],
  alternates: { canonical: `${SITE.url}/${service.slug}` },
  openGraph: {
    title: "Poly Substance Addiction Treatment in Noida | Simranshri Rehabilitation Centre",
    description: "Overcome multiple drug dependencies with expert care at Simranshri Rehabilitation Centre in Noida. Comprehensive recovery plans, 24/7 supervision, and confidential support.",
    url: `${SITE.url}/${service.slug}`,
  },
};

export default function Page() {
 return <ServicePageTemplate service={service} />;
}
