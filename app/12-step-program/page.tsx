import type { Metadata } from 'next';
import { ServicePageTemplate } from '@/components/service/ServicePageTemplate';
import { twelveStepService as service } from '@/lib/services/twelve-step';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: "12 Step Addiction Recovery Program | Simranshri Rehab",
  description: "Start your journey with our 12 Step Addiction Recovery Program at Simranshri Rehabilitation Centre. Professional care and compassionate support for lasting healing.",
  keywords: ["12 Step Addiction Recovery Program"],
  alternates: { canonical: `${SITE.url}/${service.slug}` },
  openGraph: {
    title: "12 Step Addiction Recovery | Simranshri Rehab Centre",
    description: "Reclaim your life with our proven 12 Step Addiction Recovery Program. Discover holistic healing and expert support at Simranshri Rehabilitation Centre.",
    url: `${SITE.url}/${service.slug}`,
  },
};

export default function Page() {
 return <ServicePageTemplate service={service} />;
}
