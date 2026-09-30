import Image from 'next/image';
import { Button } from '@/components/Button';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { FadeIn } from '@/components/ui/pulse-section';
import { SITE, telLink, waLink } from '@/lib/site';
import type { ServicePage } from '@/lib/services/types';

type Props = {
 service: ServicePage;
};

export function ServiceHero({ service }: Props) {
 const { hero, slug } = service;

 const breadcrumbItems = [
 { name: 'Home', href: '/' },
 { name: 'Treatment', href: '/treatment' },
 { name: hero.eyebrow, href: `/${slug}` },
 ];

 return (
 <section className="bg-white pt-12 md:pt-16 pb-16 md:pb-20 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <Breadcrumbs items={breadcrumbItems} />

 <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mt-6">
 {/* Left: copy */}
 <div className="lg:col-span-7">
 <FadeIn>
 <div className="inline-flex items-center gap-2 rounded-full border border-teal/20 bg-teal-muted px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-teal mb-7">
 <span className="w-1.5 h-1.5 rounded-full bg-teal" />
 {hero.eyebrow}
 </div>
 </FadeIn>

 <FadeIn delay={0.05}>
 <h1 className="font-display text-[clamp(36px,5.5vw,68px)] leading-[1.02] tracking-[-0.02em] text-ink mb-6">
 {hero.h1}
 </h1>
 </FadeIn>

 <FadeIn delay={0.1}>
 <p className="text-lg md:text-xl text-body leading-relaxed max-w-2xl mb-10">
 {hero.subtitle}
 </p>
 </FadeIn>

 <FadeIn delay={0.15}>
 <div className="flex flex-wrap gap-3">
 <Button href={telLink} variant="primary" withArrow>
 Call Admissions ({SITE.phone})
 </Button>
 <Button
 href={waLink(`Hi, I need help with ${hero.eyebrow.toLowerCase()} for a family member.`)}
 variant="secondary"
 >
 WhatsApp Now
 </Button>
 </div>
 </FadeIn>

 <FadeIn delay={0.2}>
 <p className="text-sm text-muted mt-7">
 Confidential · No pressure · Available 24 hours · Government approved
 </p>
 </FadeIn>
 </div>

 {/* Right: hero image */}
 <FadeIn delay={0.15} className="lg:col-span-5">
 <div className="group/service-hero relative aspect-[4/5] rounded-card overflow-hidden bg-snow shadow-[0_20px_60px_-15px_rgba(17,17,17,0.15)]">
 <Image
 src={hero.image}
 alt={hero.imageAlt}
 fill
 priority
 sizes="(min-width: 1024px) 40vw, 100vw"
 className="absolute inset-0 w-full h-full object-cover grayscale transition-[filter,transform] duration-500 group-hover/service-hero:grayscale-0 group-focus-within/service-hero:grayscale-0 group-active/service-hero:grayscale-0 group-hover/service-hero:scale-[1.03]"
 />
 <div
 aria-hidden
 className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"
 />
 </div>
 </FadeIn>
 </div>
 </div>
 </section>
 );
}
