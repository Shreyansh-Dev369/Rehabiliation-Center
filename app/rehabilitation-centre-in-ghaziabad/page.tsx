import { RehabilitationCityLandingPage } from '@/components/location/RehabilitationCityLandingPage';
import { buildRehabilitationCityMetadata, getRehabilitationCityPage } from '@/lib/rehabilitationCityLandingData';

const page = getRehabilitationCityPage('rehabilitation-centre-in-ghaziabad');

export function generateMetadata() {
  if (!page) return {};
  return buildRehabilitationCityMetadata(page);
}

export default function GhaziabadRehabPage() {
  if (!page) return null;
  return <RehabilitationCityLandingPage page={page} />;
}

