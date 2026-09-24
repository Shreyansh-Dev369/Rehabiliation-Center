import type { Metadata } from 'next';
import { LocationPageTemplate } from '@/components/location/LocationPageTemplate';
import { jaipurLocation as location } from '@/lib/locations/jaipur';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: "Rehab Centre in Jaipur | Nasha Mukti Kendra | Simranshri",
  description: "Simranshri Rehabilitation Centre is the leading Nasha Mukti Kendra in Jaipur offering compassionate addiction recovery, detoxification, and 24/7 care. Call today.",
  keywords: ["Rehab Centre in Jaipur", "Nasha Mukti Kendra in Jaipur"],
  alternates: { canonical: `${SITE.url}/${location.slug}` },
  openGraph: {
    title: "Best Rehab Centre & Nasha Mukti Kendra in Jaipur | Simranshri",
    description: "Overcome addiction with expert care at Simranshri Rehabilitation Centre in Jaipur. Premium detox, mental wellness programs, and 24/7 support. Start your recovery now.",
    url: `${SITE.url}/${location.slug}`,
  },
};

export default function Page() {
 return <LocationPageTemplate location={location} />;
}
