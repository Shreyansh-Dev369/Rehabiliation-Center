import type { Metadata } from 'next';
import { ServicePageTemplate } from '@/components/service/ServicePageTemplate';
import { familyTherapyService as service } from '@/lib/services/family-therapy';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: "Family Therapy for Addiction | Simranshri Rehabilitation",
  description: "Looking for expert family therapy in Noida? Simranshri Rehabilitation Centre offers specialized family therapy in addiction treatment to heal relationships today.",
  keywords: ["Family Therapy for Addiction", "Family Therapy in Noida", "Family Therapy in addiction treatment"],
  alternates: { canonical: `${SITE.url}/${service.slug}` },
  openGraph: {
    title: "Family Therapy for Addiction | Simranshri Rehabilitation Centre",
    description: "Discover expert family therapy for addiction at Simranshri Rehabilitation Centre in Noida. Restore trust, rebuild bonds, and support long-term recovery together.",
    url: `${SITE.url}/${service.slug}`,
  },
};

export default function Page() {
 return <ServicePageTemplate service={service} />;
}
