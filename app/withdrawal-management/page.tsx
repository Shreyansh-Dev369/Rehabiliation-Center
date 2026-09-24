import type { Metadata } from 'next';
import { ServicePageTemplate } from '@/components/service/ServicePageTemplate';
import { withdrawalService as service } from '@/lib/services/withdrawal';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: "Withdrawal Management Services in Noida | Simranshri",
  description: "Looking for expert withdrawal management in Noida? Simranshri Rehabilitation Centre offers safe, compassionate addiction withdrawal treatment. Start recovery today!",
  keywords: ["withdrawal management services", "Withdrawal Management in Noida", "Addiction Withdrawal Treatment"],
  alternates: { canonical: `${SITE.url}/${service.slug}` },
  openGraph: {
    title: "Expert Withdrawal Management Services in Noida | Simranshri",
    description: "Overcome addiction safely with professional withdrawal management services at Simranshri Rehabilitation Centre in Noida. Compassionate, 24/7 care.",
    url: `${SITE.url}/${service.slug}`,
  },
};

export default function Page() {
 return <ServicePageTemplate service={service} />;
}
