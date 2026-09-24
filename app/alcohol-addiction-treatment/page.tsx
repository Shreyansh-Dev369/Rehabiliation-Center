import type { Metadata } from 'next';
import { ServicePageTemplate } from '@/components/service/ServicePageTemplate';
import { alcoholService as service } from '@/lib/services/alcohol';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: "Alcohol Addiction Centre in Noida | Simranshri Rehabilitation Centre",
  description: "Looking for trusted alcohol addiction treatment? Our top alcohol rehab centre in Noida provides expert rehabilitation treatment and personalized recovery plans.",
  keywords: ["Alcohol Addiction Treatment", "Alcohol Addiction Centre in Noida", "Alcohol Rehabilitation Treatment in Noida", "Alcohol Rehab Centre in Noida"],
  alternates: { canonical: `${SITE.url}/${service.slug}` },
  openGraph: {
    title: "Alcohol Addiction Centre in Noida | Simranshri Rehabilitation Centre",
    description: "Looking for trusted alcohol addiction treatment? Our top alcohol rehab centre in Noida provides expert rehabilitation treatment and personalized recovery plans.",
    url: `${SITE.url}/${service.slug}`,
  },
};

export default function Page() {
 return <ServicePageTemplate service={service} />;
}
