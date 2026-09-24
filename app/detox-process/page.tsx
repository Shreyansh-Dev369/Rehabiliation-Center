import type { Metadata } from 'next';
import { PillarPageTemplate } from '@/components/pillar/PillarPageTemplate';
import { detoxProcessPillar as pillar } from '@/lib/pillars/detox-process';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: "Alcohol & Drug Detox Process in Noida | Simranshri",
  description: "Explore the safe alcohol & drug detox treatment at Simranshri Rehabilitation Centre, Noida. Medical care, expert guidance, and personalized recovery plans.",
  keywords: ["Alochol Detox Process", "Drug Detox Treatment", "Detox Process in Noida"],
  alternates: { canonical: `${SITE.url}/${pillar.slug}` },
  openGraph: {
    title: "Expert Alcohol & Drug Detox Process in Noida | Simranshri",
    description: "Start your recovery journey with medically supervised alcohol and drug detox treatment at Simranshri Rehabilitation Centre in Noida. Contact us today.",
    url: `${SITE.url}/${pillar.slug}`,
    type: 'article',
    images: [{ url: pillar.hero.image, alt: pillar.hero.imageAlt }],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Expert Alcohol & Drug Detox Process in Noida | Simranshri",
    description: "Start your recovery journey with medically supervised alcohol and drug detox treatment at Simranshri Rehabilitation Centre in Noida. Contact us today.",
    images: [pillar.hero.image],
  },
};

export default function Page() {
 return <PillarPageTemplate pillar={pillar} />;
}
