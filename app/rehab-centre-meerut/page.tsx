import type { Metadata } from 'next';
import { LocationPageTemplate } from '@/components/location/LocationPageTemplate';
import { meerutLocation as location } from '@/lib/locations/meerut';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: "Top Rehab Centre in Meerut | Simranshri Rehabilitation Centre",
  description: "Best Nasha Mukti Kendra in Meerut for addiction recovery. Simranshri Rehabilitation Centre offers expert care, detox, and counseling. Call today!",
  keywords: ["Rehab Centre in Meerut", "Nasha Mukti Kendra in Meerut"],
  alternates: { canonical: `${SITE.url}/${location.slug}` },
  openGraph: {
    title: "Leading Rehab Centre in Meerut | Simranshri Rehabilitation",
    description: "Overcome addiction with expert care at Simranshri Rehabilitation Centre, the trusted Nasha Mukti Kendra in Meerut. Start your healing journey today.",
    url: `${SITE.url}/${location.slug}`,
  },
};

export default function Page() {
 return <LocationPageTemplate location={location} />;
}
