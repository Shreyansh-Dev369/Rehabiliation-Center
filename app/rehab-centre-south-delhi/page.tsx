import { RehabCityPage, buildRehabCityMetadata } from '@/lib/rehabCityPage';

const page = {
  slug: 'rehab-centre-south-delhi',
  city: 'South Delhi',
  distance: 'about 30 to 40 km from South Delhi',
  travel: 'typically 60 to 90 minutes by road',
  areas: 'Saket, Hauz Khas, Defence Colony, Greater Kailash, Lajpat Nagar, and CR Park',
  audience: 'South Delhi families who want nearby but separate residential care at the Noida facility',
};

export const metadata = buildRehabCityMetadata(page);

export default function Page() {
  return <RehabCityPage page={page} />;
}
