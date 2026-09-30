import type { Metadata } from 'next';
import { LocationPageTemplate } from '@/components/location/LocationPageTemplate';
import { lucknowLocation as location } from '@/lib/locations/lucknow';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: "Best Rehab Centre in Lucknow | Simranshri Rehabilitation",
  description: "Looking for a trusted Nasha Mukti Kendra in Lucknow? Simranshri Rehabilitation Centre offers expert addiction treatment & care. Call for consultation!",
  keywords: ["Rehab Centre in Lucknow", "Nasha Mukti Kendra in Lucknow"],
  alternates: { canonical: `${SITE.url}/${location.slug}` },
  openGraph: {
    title: "Best Rehab Centre & Nasha Mukti Kendra in Lucknow | Simranshri",
    description: "Overcome addiction with expert medical care and compassionate counseling at Simranshri Rehabilitation Centre in Lucknow. Start your recovery journey today.",
    url: `${SITE.url}/${location.slug}`,
  },
};

export default function Page() {
 return <LocationPageTemplate location={location} />;
}
