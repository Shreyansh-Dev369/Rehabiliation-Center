import type { Metadata } from 'next';
import { ServicePageTemplate } from '@/components/service/ServicePageTemplate';
import { relapsePreventionService as service } from '@/lib/services/relapse-prevention';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: "Relapse Prevention Rehabilitation Centres in Noida | Simranshri",
  description: "Leading relapse prevention for addiction at Simranshri Rehabilitation Centre in Noida. Get expert counselling, 24/7 care & structured aftercare support. Call today!",
  keywords: ["Relapse Prevention for Addiction", "Relapse Prevention Rehabilitation Centres in Noida"],
  alternates: { canonical: `${SITE.url}/${service.slug}` },
  openGraph: {
    title: "Relapse Prevention Rehab Centre Noida | Simranshri",
    description: "Break the cycle of addiction with expert relapse prevention programs at Simranshri Rehabilitation Centre in Noida. Contact us for 24/7 compassionate care.",
    url: `${SITE.url}/${service.slug}`,
  },
};

export default function Page() {
 return <ServicePageTemplate service={service} />;
}
