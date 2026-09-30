import { RehabCityPage, buildRehabCityMetadata } from '@/lib/rehabCityPage';

const page = {
  slug: 'rehab-centre-sonipat',
  city: 'Sonipat',
  distance: 'a planned intercity admission from Sonipat',
  travel: 'usually 2 to 3 hours depending on Delhi NCR traffic',
  areas: 'Model Town, Kundli, Murthal, Ganaur, Rai, and Sonipat city',
  audience: 'families in Sonipat comparing privacy, residential separation, and family-guided admission into Noida',
};

export const metadata = buildRehabCityMetadata(page);

export default function Page() {
  return <RehabCityPage page={page} />;
}
