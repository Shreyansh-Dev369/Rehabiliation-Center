import type { Metadata } from 'next';
import { ServicePageTemplate } from '@/components/service/ServicePageTemplate';
import { cocaineService as service } from '@/lib/services/cocaine';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: "Cocaine Rehab Centre in Noida | Simranshri Rehab",
  description: "Seek expert cocaine addiction treatment in Noida at Simranshri Rehabilitation Centre. Get personalized care, therapy, and recovery support. Call today.",
  keywords: ["Cocaine Addiction Treatment", "Cocaine Rehab Centre in Noida", "Cocaine Addiction Treatment in Noida"],
  alternates: { canonical: `${SITE.url}/${service.slug}` },
  openGraph: {
    title: "Premier Cocaine Rehab Centre in Noida | Simranshri Rehabilitation Centre",
    description: "Break free from addiction with professional Cocaine Addiction Treatment in Noida. Simranshri Rehabilitation Centre offers compassionate, 24/7 expert care.",
    url: `${SITE.url}/${service.slug}`,
  },
};

export default function Page() {
 return <ServicePageTemplate service={service} />;
}
