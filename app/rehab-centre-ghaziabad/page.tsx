import type { Metadata } from 'next';
import { LocationPageTemplate } from '@/components/location/LocationPageTemplate';
import { ghaziabadLocation as location } from '@/lib/locations/ghaziabad';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: "Rehab Centre & Nasha Mukti Kendra in Ghaziabad | Simranshri",
  description: "Leading Nasha Mukti Kendra & Rehab Centre in Ghaziabad. Simranshri Rehabilitation Centre offers expert addiction treatment & care. Call for top recovery help!",
  keywords: ["Rehab Centre in Ghaziabad", "Nasha Mukti Kendra in Ghaziabad"],
  alternates: { canonical: `${SITE.url}/${location.slug}` },
  openGraph: {
    title: "Nasha Mukti Kendra & Rehab Centre in Ghaziabad | Simranshri",
    description: "Looking for a trusted Nasha Mukti Kendra or Rehab Centre in Ghaziabad? Simranshri Rehabilitation Centre provides compassionate, expert addiction recovery support.",
    url: `${SITE.url}/${location.slug}`,
  },
};

export default function Page() {
 return <LocationPageTemplate location={location} />;
}
