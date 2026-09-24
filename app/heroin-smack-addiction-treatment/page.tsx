import type { Metadata } from 'next';
import { ServicePageTemplate } from '@/components/service/ServicePageTemplate';
import { heroinSmackService as service } from '@/lib/services/heroin-smack';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: "Heroin De Addiction Centre Noida | Simranshri Rehab",
  description: "Looking for a trusted Heroin De Addiction Centre? Simranshri Rehabilitation Centre offers expert heroin addiction treatment in Noida. Start your recovery today.",
  keywords: ["Heroin De Addiction Centre", "Heroin Addiction Treatment in Noida", "Heroin Rehab Centre"],
  alternates: { canonical: `${SITE.url}/${service.slug}` },
  openGraph: {
    title: "Heroin De Addiction Centre in Noida | Simranshri Rehabilitation Centre",
    description: "Break free from heroin addiction with compassionate, evidence-based treatment at Simranshri Rehabilitation Centre in Noida. Confidential and expert care.",
    url: `${SITE.url}/${service.slug}`,
  },
};

export default function Page() {
 return <ServicePageTemplate service={service} />;
}
