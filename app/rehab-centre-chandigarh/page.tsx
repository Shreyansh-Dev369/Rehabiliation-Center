import type { Metadata } from 'next';
import { LocationPageTemplate } from '@/components/location/LocationPageTemplate';
import { chandigarhLocation as location } from '@/lib/locations/chandigarh';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: "Best Rehab Centre in Chandigarh | Simranshri Nasha Mukti Kendra",
  description: "Looking for a trusted Rehab Centre in Chandigarh? Simranshri Rehabilitation Centre offers expert Nasha Mukti Kendra treatments for long-term addiction recovery.",
  keywords: ["Rehab Centre in Chandigarh", "Nasha Mukti Kendra in Chandigarh"],
  alternates: { canonical: `${SITE.url}/${location.slug}` },
  openGraph: {
    title: "Best Rehab Centre in Chandigarh | Simranshri Nasha Mukti Kendra",
    description: "Find compassionate care at Simranshri Rehabilitation Centre—the leading Rehab Centre & Nasha Mukti Kendra in Chandigarh offering dedicated, 24/7 addiction treatment.",
    url: `${SITE.url}/${location.slug}`,
  },
};

export default function Page() {
 return <LocationPageTemplate location={location} />;
}
