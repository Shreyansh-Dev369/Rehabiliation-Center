import type { Metadata } from 'next';
import { PillarPageTemplate } from '@/components/pillar/PillarPageTemplate';
import { drugWithdrawalPillar as pillar } from '@/lib/pillars/drug-withdrawal';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: "Drug Detox & Withdrawal Treatment | Simranshri Rehab Noida",
  description: "Looking for trusted drug detox treatment in Noida? Simranshri Rehabilitation Centre offers expert drug withdrawal treatment in a safe, supportive recovery environment.",
  keywords: ["Drug Withdrawal Treatment", "Drug Detox Centre", "Drug Detox Treatment in noida"],
  alternates: { canonical: `${SITE.url}/${pillar.slug}` },
  openGraph: {
    title: "Best Drug Detox Centre in Noida | Simranshri Rehabilitation",
    description: "Start your recovery with expert drug detox and withdrawal treatment in Noida at Simranshri Rehabilitation Centre. Reach out for 24/7 safe and compassionate care today.",
    url: `${SITE.url}/${pillar.slug}`,
    type: 'article',
    images: [{ url: pillar.hero.image, alt: pillar.hero.imageAlt }],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Best Drug Detox Centre in Noida | Simranshri Rehabilitation",
    description: "Start your recovery with expert drug detox and withdrawal treatment in Noida at Simranshri Rehabilitation Centre. Reach out for 24/7 safe and compassionate care today.",
    images: [pillar.hero.image],
  },
};

export default function Page() {
 return <PillarPageTemplate pillar={pillar} />;
}
