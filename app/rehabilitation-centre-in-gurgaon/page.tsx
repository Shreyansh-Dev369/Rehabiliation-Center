import { RehabilitationCityLandingPage } from '@/components/location/RehabilitationCityLandingPage';
import { buildRehabilitationCityMetadata, getRehabilitationCityPage } from '@/lib/rehabilitationCityLandingData';

const page = getRehabilitationCityPage('rehabilitation-centre-in-gurgaon');

export function generateMetadata() {
  if (!page) return {};
  return buildRehabilitationCityMetadata(page);
}

export default function GurgaonRehabPage() {
  if (!page) return null;
  return <RehabilitationCityLandingPage page={page} />;
}

