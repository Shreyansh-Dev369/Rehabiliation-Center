import type { Metadata } from 'next';
import { ServicePageTemplate } from '@/components/service/ServicePageTemplate';
import { prescriptionService as service } from '@/lib/services/prescription';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: "Prescription Drug De Addiction in Noida | Simranshri Rehab Centre",
  description: "Trusted prescription drug addiction treatment & abuse treatment at Simranshri Rehabilitation Centre. Get expert prescription drug de addiction in Noida.",
  keywords: ["Prescription Drug Addiction Treatment", "Prescription Drug Abuse Treatment", "Prescription Drug De Addiction in Noida"],
  alternates: { canonical: `${SITE.url}/${service.slug}` },
  openGraph: {
    title: "Prescription Drug De Addiction in Noida | Simranshri Rehab Centre",
    description: "Trusted prescription drug addiction treatment & abuse treatment at Simranshri Rehabilitation Centre. Get expert prescription drug de addiction in Noida.",
    url: `${SITE.url}/${service.slug}`,
  },
};

export default function Page() {
 return <ServicePageTemplate service={service} />;
}
