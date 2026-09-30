import type { Metadata } from 'next';
import { LocationPageTemplate } from '@/components/location/LocationPageTemplate';
import { faridabadLocation as location } from '@/lib/locations/faridabad';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: "Rehab Centre in Faridabad | Nasha Mukti Kendra | Simranshri",
  description: "Looking for a trusted Rehab Centre in Faridabad? Simranshri Rehabilitation Centre offers expert addiction recovery & holistic care. Call our Nasha Mukti Kendra today.",
  keywords: ["Rehab Centre in Faridabad", "Nasha Mukti Kendra in Faridabad"],
  alternates: { canonical: `${SITE.url}/${location.slug}` },
  openGraph: {
    title: "Best Rehab Centre & Nasha Mukti Kendra in Faridabad | Simranshri",
    description: "Get compassionate, expert addiction recovery care at Simranshri Rehabilitation Centre in Faridabad. De-addiction & holistic therapy available 24/7.",
    url: `${SITE.url}/${location.slug}`,
  },
};

export default function Page() {
 return <LocationPageTemplate location={location} />;
}
