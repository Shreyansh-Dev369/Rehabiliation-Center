import type { Metadata } from 'next';
import { PillarPageTemplate } from '@/components/pillar/PillarPageTemplate';
import { alcoholWithdrawalPillar as pillar } from '@/lib/pillars/alcohol-withdrawal';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: "Alcohol Withdrawal Treatment in Noida | Simranshri",
  description: "Looking for an Alcohol Withdrawal Centre? Simranshri Rehabilitation Centre offers expert, compassionate Alcohol Withdrawal Treatment in Noida. Call us today!",
  keywords: ["Alcohol Withdrawal Treatment in Noida", "Alcohol Withdrawal Centre"],
  alternates: { canonical: `${SITE.url}/${pillar.slug}` },
  openGraph: {
    title: "Expert Alcohol Withdrawal Treatment in Noida | Simranshri",
    description: "Overcome addiction with expert care at Simranshri Rehabilitation Centre, a leading Alcohol Withdrawal Centre offering treatment in Noida. Begin healing today.",
    url: `${SITE.url}/${pillar.slug}`,
    type: 'article',
    images: [{ url: pillar.hero.image, alt: pillar.hero.imageAlt }],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Expert Alcohol Withdrawal Treatment in Noida | Simranshri",
    description: "Overcome addiction with expert care at Simranshri Rehabilitation Centre, a leading Alcohol Withdrawal Centre offering treatment in Noida. Begin healing today.",
    images: [pillar.hero.image],
  },
};

export default function Page() {
 return <PillarPageTemplate pillar={pillar} />;
}
