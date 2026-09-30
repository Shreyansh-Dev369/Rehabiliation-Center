import type { Metadata } from 'next';
import { LocationPageTemplate } from '@/components/location/LocationPageTemplate';
import { gurugramLocation as location } from '@/lib/locations/gurugram';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: "Rehab Centre in Gurugram | Simranshri Rehabilitation Centre",
  description: "Simranshri Rehabilitation Centre is a leading Rehab Centre and Nasha Mukti Kendra in Gurugram, providing expert addiction treatment & care. Call today!",
  keywords: ["Rehab Centre in Gurugram", "Nasha Mukti Kendra in Gurugram"],
  alternates: { canonical: `${SITE.url}/${location.slug}` },
  openGraph: {
    title: "Simranshri Rehabilitation Centre | Top Rehab & Nasha Mukti Kendra in Gurugram",
    description: "Transform your life with Simranshri Rehabilitation Centre. Premier Rehab Centre & Nasha Mukti Kendra in Gurugram offering compassionate, holistic addiction treatment.",
    url: `${SITE.url}/${location.slug}`,
  },
};

export default function Page() {
 return <LocationPageTemplate location={location} />;
}
