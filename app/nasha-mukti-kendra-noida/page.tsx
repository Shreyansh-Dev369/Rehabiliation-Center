import type { Metadata } from 'next';
import { ServicePageTemplate } from '@/components/service/ServicePageTemplate';
import { nashaMuktiService as service } from '@/lib/services/nasha-mukti-kendra';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: "Best Nasha Mukti Kendra in Noida, NCR | Simranshri",
  description: "Premier Nasha Mukti Kendra in Noida & NCR. Simranshri Rehabilitation Centre offers 24/7 care, expert therapy, detox, and personalized recovery plans. Call today.",
  keywords: ["Nasha Mukti Kendra in Noida", "Nasha Mukti Kendra", "Nasha Mukti Kendra in NCR"],
  alternates: { canonical: `${SITE.url}/${service.slug}` },
  openGraph: {
    title: "Trusted Nasha Mukti Kendra in Noida & NCR | Simranshri Rehab",
    description: "Seeking a reliable Nasha Mukti Kendra in Noida or NCR? Simranshri Rehabilitation Centre provides medical detox, therapy, and confidential 24/7 addiction care.",
    url: `${SITE.url}/${service.slug}`,
  },
};

export default function Page() {
 return <ServicePageTemplate service={service} />;
}
