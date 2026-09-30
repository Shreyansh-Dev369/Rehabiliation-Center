import { RehabCityPage, buildRehabCityMetadata } from '@/lib/rehabCityPage';

const page = {
  slug: 'rehab-centre-hapur',
  city: 'Hapur',
  distance: 'about 75 km from Hapur',
  travel: 'usually 90 minutes to 2 hours by road',
  areas: 'Pilkhua, Garhmukteshwar, Modinagar corridor, Meerut Road, Hapur city, and Babugarh',
  audience: 'families in Hapur who need a clinically structured residential programme outside local peer triggers',
};

export const metadata = buildRehabCityMetadata(page);

export default function Page() {
  return <RehabCityPage page={page} />;
}
