import type { Metadata } from 'next';
import { LocationPageTemplate } from '@/components/location/LocationPageTemplate';
import { agraLocation as location } from '@/lib/locations/agra';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: "Best Rehab Centre in Agra | Simranshri Rehabilitation Centre",
  description: "Leading Nasha Mukti Kendra in Agra. Simranshri Rehabilitation Centre offers expert addiction recovery, detox, & mental health support. Start your healing today.",
  keywords: ["Rehab Centre in Agra", "Nasha Mukti Kendra in Agra"],
  alternates: { canonical: `${SITE.url}/${location.slug}` },
  openGraph: {
    title: "Nasha Mukti Kendra in Agra | Simranshri Rehabilitation Centre",
    description: "Leading Nasha Mukti Kendra in Agra. Simranshri Rehabilitation Centre offers expert addiction recovery, detox, & mental health support. Start your healing today.",
    url: `${SITE.url}/${location.slug}`,
  },
};

export default function Page() {
 return <LocationPageTemplate location={location} />;
}
