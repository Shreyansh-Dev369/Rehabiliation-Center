import type { Metadata } from 'next';
import { LocationPageTemplate } from '@/components/location/LocationPageTemplate';
import { chandigarhLocation as location } from '@/lib/locations/chandigarh';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
 title: location.title,
 description: location.metaDescription,
 keywords: location.keywords,
 alternates: { canonical: `${SITE.url}/${location.slug}` },
};

export default function Page() {
 return <LocationPageTemplate location={location} />;
}
