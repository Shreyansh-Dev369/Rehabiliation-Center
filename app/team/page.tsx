import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Button } from '@/components/Button';
import { BreadcrumbSchema } from '@/components/SchemaOrg';
import { TeamGrid } from '@/components/ui/team-grid';
import { FadeIn } from '@/components/ui/pulse-section';
import { allTeam } from '@/lib/team';
import { SITE, telLink, waLink } from '@/lib/site';

const PAGE_URL = '/team';

export const metadata: Metadata = {
 title: 'Team | SimranShri Rehabilitation Centre Noida',
 description:
 'Meet the SimranShri team supporting counselling, family communication, emotional recovery, assessment, group sessions, and supervised rehabilitation care in Noida.',
 alternates: { canonical: `${SITE.url}${PAGE_URL}` },
};

const breadcrumbs = [
 { name: 'Home', href: '/' },
 { name: 'About', href: '/about' },
 { name: 'Team', href: PAGE_URL },
];

export default function TeamPage() {
 return (
 <>
 <BreadcrumbSchema items={breadcrumbs} />

 <section className="bg-white pt-12 md:pt-16 pb-16 md:pb-20 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <Breadcrumbs items={breadcrumbs} />

 <div className="max-w-3xl mt-6">
 <FadeIn>
 <div className="inline-flex items-center gap-2 rounded-full border border-teal/20 bg-teal-muted px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-teal mb-7">
 <span className="w-1.5 h-1.5 rounded-full bg-teal" />
 Team
 </div>
 </FadeIn>
 <FadeIn delay={0.05}>
 <h1 className="font-display text-[clamp(36px,5.5vw,64px)] leading-[1.02] tracking-[-0.02em] text-ink mb-6">
 The people supporting counselling, recovery, and family care.
 </h1>
 </FadeIn>
 <FadeIn delay={0.1}>
 <p className="text-lg md:text-xl text-body leading-relaxed">
 SimranShri&rsquo;s team brings together counselling, psychiatric assessment where
 applicable, family support, group work, emotional stabilisation, and holistic
 wellness practices inside a supervised residential environment.
 </p>
 </FadeIn>
 <FadeIn delay={0.15}>
 <div className="mt-8 flex flex-wrap gap-3">
 <Button href={telLink} variant="primary" withArrow>
 Call Admissions ({SITE.phone})
 </Button>
 <Button href={waLink('Hi, I would like to know more about the SimranShri team.')} variant="secondary">
 WhatsApp Now
 </Button>
 </div>
 </FadeIn>
 </div>
 </div>
 </section>

 <section className="bg-snow py-20 md:py-28 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <FadeIn>
 <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
 <div>
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-4">
 Clinical and counselling support
 </div>
 <h2 className="font-display text-[34px] md:text-[46px] leading-[1.05] text-ink max-w-2xl">
 A calm, multidisciplinary support team.
 </h2>
 </div>
 <div className="font-mono text-[11px] uppercase tracking-widest text-muted">
 {allTeam.length} Team Members
 </div>
 </div>
 </FadeIn>

 <TeamGrid members={allTeam} />
 </div>
 </section>

 <section className="bg-white py-20 md:py-24 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
 <div className="lg:col-span-4">
 <FadeIn>
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-4">
 Useful next pages
 </div>
 <h2 className="font-display text-[30px] md:text-[38px] leading-[1.1] text-ink">
 Learn how the support connects.
 </h2>
 </FadeIn>
 </div>
 <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
 {[
 { href: '/about', label: 'About SimranShri', body: 'Founding story, philosophy, approval, and family-centred care.' },
 { href: '/de-addiction-counselling', label: 'De-Addiction Counselling', body: 'How individual and group counselling support behaviour change.' },
 { href: '/family-therapy-addiction-india', label: 'Family Therapy', body: 'How family communication and boundaries are rebuilt.' },
 { href: '/blog', label: 'Recovery Blog', body: 'Practical reading for families planning the next step.' },
 ].map((item) => (
 <FadeIn key={item.href}>
 <Link
 href={item.href}
 className="group block h-full rounded-card border border-border-light bg-white p-6 transition-all hover:border-teal hover:bg-teal-muted/30"
 >
 <h3 className="font-display text-[20px] leading-tight text-ink group-hover:text-teal transition-colors">
 {item.label}
 </h3>
 <p className="mt-3 text-[14.5px] leading-[1.6] text-body">{item.body}</p>
 </Link>
 </FadeIn>
 ))}
 </div>
 </div>
 </div>
 </section>
 </>
 );
}
