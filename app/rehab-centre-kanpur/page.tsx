import type { Metadata } from 'next';
import { LocationPageTemplate } from '@/components/location/LocationPageTemplate';
import { kanpurLocation as location } from '@/lib/locations/kanpur';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: "Rehab Centre in Kanpur | Simranshri Rehabilitation Centre",
  description: "Looking for a trusted Nasha Mukti Kendra in Kanpur? Simranshri Rehabilitation Centre offers expert addiction recovery & mental healthcare. Start healing today!",
  keywords: ["Rehab Centre in Kanpur", "Nasha Mukti Kendra in Kanpur"],
  alternates: { canonical: `${SITE.url}/${location.slug}` },
  openGraph: {
    title: "Best Rehab Centre & Nasha Mukti Kendra in Kanpur | Simranshri",
    description: "Break free from addiction with personalized care at Simranshri Rehabilitation Centre in Kanpur. Safe, compassionate, and effective recovery programs.",
    url: `${SITE.url}/${location.slug}`,
  },
};

export default function Page() {
 return <LocationPageTemplate location={location} />;
}
