import { RehabilitationCityLandingPage } from '@/components/location/RehabilitationCityLandingPage';
import { buildRehabilitationCityMetadata, getRehabilitationCityPage } from '@/lib/rehabilitationCityLandingData';

const page = getRehabilitationCityPage('rehabilitation-centre-in-greater-noida');

export function generateMetadata() {
  if (!page) return {};
  return buildRehabilitationCityMetadata(page);
}

export default function GreaterNoidaRehabPage() {
  if (!page) return null;
  return <RehabilitationCityLandingPage page={page} />;
}

