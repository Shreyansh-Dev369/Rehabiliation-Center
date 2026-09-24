import type { Metadata } from 'next';
import { LocationPageTemplate } from '@/components/location/LocationPageTemplate';
import { delhiLocation as location } from '@/lib/locations/delhi';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: "Best Drug Rehab Centre in Delhi | Simranshri Rehabilitation Centre",
  description: "Looking for a trusted Rehab Centre in Delhi? Simranshri Rehabilitation Centre provides expert drug addiction recovery, therapy, and 24/7 care. Call us today!",
  keywords: ["Rehab Centre in Delhi", "Drug Rehab Centre in Delhi"],
  alternates: { canonical: `${SITE.url}/${location.slug}` },
  openGraph: {
    title: "Best Drug Rehab Centre in Delhi | Simranshri Rehabilitation",
    description: "Begin your path to recovery with Simranshri Rehabilitation Centre—Delhi's trusted drug rehab facility offering personalized treatments and professional care.",
    url: `${SITE.url}/${location.slug}`,
  },
};

export default function Page() {
 return <LocationPageTemplate location={location} />;
}
