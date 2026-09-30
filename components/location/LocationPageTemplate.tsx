import { FAQSchema, BreadcrumbSchema } from '@/components/SchemaOrg';
import { LocationHero } from './LocationHero';
import { LocationStats } from './LocationStats';
import { LocationWhy } from './LocationWhy';
import { LocationServing } from './LocationServing';
import { LocationInfrastructure } from './LocationInfrastructure';
import { LocationPickupBlock } from './LocationPickupBlock';
import { LocationFAQ } from './LocationFAQ';
import { LocationFinalCTA } from './LocationFinalCTA';
import type { LocationPage } from '@/lib/locations/types';

type Props = { location: LocationPage };

export function LocationPageTemplate({ location }: Props) {
 const breadcrumbItems = [
 { name: 'Home', href: '/' },
 { name: 'Locations', href: '/locations' },
 { name: location.city, href: `/${location.slug}` },
 ];

 return (
 <>
 <FAQSchema questions={location.faqs} />
 <BreadcrumbSchema items={breadcrumbItems} />

 <LocationHero location={location} />
 <LocationStats location={location} />
 <LocationWhy location={location} />
 <LocationServing location={location} />
 <LocationInfrastructure location={location} />
 <LocationPickupBlock location={location} />
 <LocationFAQ location={location} />
 <LocationFinalCTA location={location} />
 </>
 );
}
