import { RehabCityPage, buildRehabCityMetadata } from '@/lib/rehabCityPage';

const page = {
  slug: 'rehab-centre-greater-noida',
  city: 'Greater Noida',
  distance: 'within local reach of the Noida facility',
  travel: 'typically 30 to 50 minutes by road',
  areas: 'Pari Chowk, Alpha 1, Beta 2, Knowledge Park, Noida Extension, and the Yamuna Expressway corridor',
  audience: 'Greater Noida families who need practical admission support and family involvement',
};

export const metadata = buildRehabCityMetadata(page);

export default function Page() {
  return <RehabCityPage page={page} />;
}
