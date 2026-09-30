import type { Metadata } from 'next';
import { ServicePageTemplate } from '@/components/service/ServicePageTemplate';
import { detoxService as service } from '@/lib/services/detox';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: "Detox Program in India | Simranshri Rehabilitation Centre",
  description: "Looking for an alcohol & drug detox centre in Noida? Simranshri Rehabilitation Centre offers a leading detox program in India for a safe, medical recovery.",
  keywords: ["Detox Program in India", "Drug Detox Centre in Noida", "Alcohol Detox Program in Noida"],
  alternates: { canonical: `${SITE.url}/${service.slug}` },
  openGraph: {
    title: "Leading Drug & Alcohol Detox Centre in Noida | Simranshri",
    description: "Start your recovery with a trusted detox program in India. Simranshri Rehabilitation Centre provides compassionate, expert-led alcohol & drug detox in Noida.",
    url: `${SITE.url}/${service.slug}`,
  },
};

export default function Page() {
 return <ServicePageTemplate service={service} />;
}
