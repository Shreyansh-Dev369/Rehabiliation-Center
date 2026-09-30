import type { Metadata } from 'next';
import { ServicePageTemplate } from '@/components/service/ServicePageTemplate';
import { tobaccoService as service } from '@/lib/services/tobacco';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: "Tobacco Addiction Treatment | Simranshri Rehabilitation Centre",
  description: "Overcome smoking and tobacco habits with expert Tobacco Addiction Treatment at Simranshri Rehabilitation Centre. Start your personalized recovery journey today.",
  keywords: ["Tobacco Addiction Treatment"],
  alternates: { canonical: `${SITE.url}/${service.slug}` },
  openGraph: {
    title: "Tobacco Addiction Treatment | Simranshri Rehabilitation Centre",
    description: "Break free from tobacco dependency with personalized therapy and professional care at Simranshri Rehabilitation Centre. Reach out now for expert guidance.",
    url: `${SITE.url}/${service.slug}`,
  },
};

export default function Page() {
 return <ServicePageTemplate service={service} />;
}
