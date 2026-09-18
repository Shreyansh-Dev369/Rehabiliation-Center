import type { Metadata } from 'next';
import { PillarPageTemplate } from '@/components/pillar/PillarPageTemplate';
import { alcoholWithdrawalPillar as pillar } from '@/lib/pillars/alcohol-withdrawal';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
 title: pillar.title,
 description: pillar.metaDescription,
 keywords: pillar.keywords,
 alternates: { canonical: `${SITE.url}/${pillar.slug}` },
 openGraph: {
 title: pillar.title,
 description: pillar.metaDescription,
 url: `${SITE.url}/${pillar.slug}`,
 type: 'article',
 images: [{ url: pillar.hero.image, alt: pillar.hero.imageAlt }],
 },
 twitter: {
 card: 'summary_large_image',
 title: pillar.title,
 description: pillar.metaDescription,
 images: [pillar.hero.image],
 },
};

export default function Page() {
 return <PillarPageTemplate pillar={pillar} />;
}
