import type { Metadata } from 'next';
import { ServicePageTemplate } from '@/components/service/ServicePageTemplate';
import { deAddictionCounsellingService as service } from '@/lib/services/de-addiction-counselling';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: "De-Addiction Counselling Course | Simranshri Centre",
  description: "Enroll in a top De-Addiction Counselling Course at Simranshri Rehabilitation Centre. Expert De Addiction Counselling in Noida to help transform lives today.",
  keywords: ["De addiction counselling course", "De Addiction Counselling in Noida"],
  alternates: { canonical: `${SITE.url}/${service.slug}` },
  openGraph: {
    title: "De-Addiction Counselling Course | Simranshri Centre",
    description: "Enroll in a top De-Addiction Counselling Course at Simranshri Rehabilitation Centre. Expert De Addiction Counselling in Noida to help transform lives today.",
    url: `${SITE.url}/${service.slug}`,
  },
};

export default function Page() {
 return <ServicePageTemplate service={service} />;
}
