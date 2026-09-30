import type { Metadata } from 'next';
import { BlogIndexClient } from './BlogIndexClient';
import { SITE } from '@/lib/site';

const PAGE_URL = '/blog';
export const metadata: Metadata = {
 title: 'Recovery Resources & Family Guides | SimranShri Knowledge Centre',
 description:
 'Practical guides for families navigating alcohol and drug addiction treatment in India. How to choose a rehab centre, signs of addiction, detox safety, family therapy, and aftercare guidance.',
 keywords: [
 'addiction blog india',
 'rehabilitation guides',
 'addiction family resources',
 'de-addiction blog',
 'recovery guides india',
 ],
 alternates: { canonical: `${SITE.url}${PAGE_URL}` },
};

export default function Page() {
 return <BlogIndexClient />;
}
