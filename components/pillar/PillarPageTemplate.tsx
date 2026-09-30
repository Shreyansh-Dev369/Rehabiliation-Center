import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Button } from '@/components/Button';
import { FAQ } from '@/components/FAQ';
import { FadeIn } from '@/components/ui/pulse-section';
import { AnimatedBlob } from '@/components/ui/animated-blob';
import { ContactForm } from '@/components/ContactForm';
import {
 BreadcrumbSchema,
 FAQSchema,
 MedicalConditionSchema,
 MedicalWebPageSchema,
} from '@/components/SchemaOrg';
import { SITE, telLink, waLink } from '@/lib/site';
import type { PillarPage, PillarBlock } from '@/lib/pillars/types';

type Props = { pillar: PillarPage };

function renderBlock(block: PillarBlock, idx: number) {
 switch (block.type) {
 case 'p':
 return (
 <p key={idx} className="text-[18px] md:text-[19px] leading-[1.7] text-body mt-6 first:mt-0">
 {block.text}
 </p>
 );
 case 'h3':
 return (
 <h3
 key={idx}
 className="font-display text-[24px] md:text-[28px] leading-[1.2] text-ink mt-12 mb-3"
 >
 {block.text}
 </h3>
 );
 case 'ul':
 return (
 <ul key={idx} className="mt-6 space-y-3">
 {block.items.map((item, i) => (
 <li
 key={i}
 className="flex gap-3 text-[16.5px] md:text-[17px] leading-[1.65] text-body"
 >
 <span
 aria-hidden
 className="shrink-0 mt-[0.6rem] w-1.5 h-1.5 rounded-full bg-teal"
 />
 <span>{item}</span>
 </li>
 ))}
 </ul>
 );
 case 'ol':
 return (
 <ol key={idx} className="mt-6 space-y-3 list-none counter-reset">
 {block.items.map((item, i) => (
 <li
 key={i}
 className="flex gap-4 text-[16.5px] md:text-[17px] leading-[1.65] text-body"
 >
 <span className="font-mono text-[12px] text-teal pt-1 tabular-nums shrink-0">
 {String(i + 1).padStart(2, '0')}
 </span>
 <span>{item}</span>
 </li>
 ))}
 </ol>
 );
 case 'callout': {
 const variant = block.variant ?? 'teal';
 const palette =
 variant === 'warn'
 ? 'border-emergency/25 bg-emergency/[0.04]': variant === 'info'
 ? 'border-border-cool bg-snow': 'border-teal/20 bg-teal-muted/40';
 const eyebrow = variant === 'warn' ? 'text-emergency': 'text-teal';
 return (
 <aside
 key={idx}
 className={`my-10 rounded-card border ${palette} p-6 md:p-8`}
 >
 <div
 className={`font-mono text-[10px] uppercase tracking-widest ${eyebrow} mb-3`}
 >
 {variant === 'warn' ? 'Important': variant === 'info' ? 'Context': 'Family note'}
 </div>
 <div className="font-display text-[20px] md:text-[22px] leading-[1.25] text-ink mb-2">
 {block.title}
 </div>
 <p className="text-[15.5px] md:text-[16px] leading-[1.65] text-body">
 {block.body}
 </p>
 </aside>
 );
 }
 }
}

export function PillarPageTemplate({ pillar }: Props) {
 const breadcrumbs = [
 { name: 'Home', href: '/' },
 { name: 'Blog', href: '/blog' },
 { name: pillar.hero.eyebrow, href: `/${pillar.slug}` },
 ];

 return (
 <>
 {/* Schema */}
 <BreadcrumbSchema items={breadcrumbs} />
 <FAQSchema questions={pillar.faqs} />
 {pillar.schemaType === 'clinicalCondition' && (
 <MedicalConditionSchema
 name={pillar.conditionName ?? pillar.hero.eyebrow}
 description={pillar.metaDescription}
 url={`/${pillar.slug}`}
 signsAndSymptoms={pillar.atAGlance.map((a) => `${a.label}: ${a.value}`)}
 />
 )}
 {pillar.schemaType === 'clinicalWebPage' && (
 <MedicalWebPageSchema
 name={pillar.hero.h1}
 description={pillar.metaDescription}
 url={`/${pillar.slug}`}
 audience="Family"
 about={pillar.conditionName}
 reviewedBy={{ name: 'Dr. Vikas Singhal', role: 'Psychiatrist, SimranShri' }}
 />
 )}

 {/* HERO */}
 <section className="bg-white pt-12 md:pt-16 pb-16 md:pb-20 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <Breadcrumbs items={breadcrumbs} />

 <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mt-6">
 <div className="lg:col-span-8">
 <FadeIn>
 <div className="inline-flex items-center gap-2 rounded-full border border-teal/20 bg-teal-muted px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-teal mb-7">
 <span className="w-1.5 h-1.5 rounded-full bg-teal" />
 {pillar.hero.eyebrow}
 </div>
 </FadeIn>
 <FadeIn delay={0.05}>
 <h1 className="font-display text-[clamp(36px,5.8vw,68px)] leading-[1.02] tracking-[-0.02em] text-ink mb-6">
 {pillar.hero.h1}
 </h1>
 </FadeIn>
 <FadeIn delay={0.1}>
 <p className="text-lg md:text-xl text-body leading-relaxed max-w-2xl mb-8">
 {pillar.hero.subtitle}
 </p>
 </FadeIn>
 <FadeIn delay={0.15}>
 <div className="flex flex-wrap gap-3">
 <Button href={telLink} variant="primary" withArrow>
 Speak to admissions
 </Button>
 <Button
 href={waLink('Hi, I read the SimranShri guide and need to talk to someone.')}
 variant="secondary"
 >
 WhatsApp Now
 </Button>
 </div>
 </FadeIn>
 </div>

 {/* At-a-glance card */}
 <FadeIn delay={0.1} className="lg:col-span-4">
 <div className="rounded-card bg-snow border border-border-light p-7 md:p-8">
 <div className="font-mono text-[10px] uppercase tracking-widest text-teal mb-5">
 At a glance
 </div>
 <dl className="space-y-4">
 {pillar.atAGlance.map((row) => (
 <div key={row.label}>
 <dt className="font-mono text-[10px] uppercase tracking-widest text-muted mb-1">
 {row.label}
 </dt>
 <dd className="font-display text-[18px] md:text-[19px] leading-snug text-ink">
 {row.value}
 </dd>
 </div>
 ))}
 </dl>
 </div>
 </FadeIn>
 </div>
 </div>
 </section>

 {/* DIRECT ANSWER — AI-citation block */}
 <section className="bg-snow py-20 md:py-24 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
 <div className="lg:col-span-4">
 <FadeIn>
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-3">
 In one paragraph
 </div>
 <h2 className="font-display text-[28px] md:text-[34px] leading-[1.1] text-ink">
 {pillar.directAnswer.question}
 </h2>
 </FadeIn>
 </div>
 <div className="lg:col-span-8">
 <FadeIn delay={0.08}>
 <p className="text-[20px] md:text-[22px] leading-[1.6] text-ink font-medium max-w-3xl">
 {pillar.directAnswer.answer}
 </p>
 </FadeIn>
 </div>
 </div>
 </div>
 </section>

 {/* TOC + sectioned editorial body — sticky left, content right */}
 <section className="bg-white py-20 md:py-28 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
 <aside className="lg:col-span-4">
 <div className="lg:sticky lg:top-28">
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-4">
 On this page
 </div>
 <nav>
 <ol className="space-y-3">
 {pillar.sections.map((s, i) => (
 <li key={s.id} className="flex gap-3 text-[14.5px] leading-[1.5]">
 <span className="font-mono text-[11px] text-muted pt-[3px] tabular-nums shrink-0">
 {String(i + 1).padStart(2, '0')}
 </span>
 <a
 href={`#${s.id}`}
 className="text-body hover:text-teal transition-colors"
 >
 {s.heading}
 </a>
 </li>
 ))}
 </ol>
 </nav>

 <div className="mt-10 rounded-card border border-border-light bg-snow p-6">
 <div className="font-mono text-[10px] uppercase tracking-widest text-teal mb-3">
 Need to talk now?
 </div>
 <p className="text-[14.5px] leading-[1.55] text-body mb-4">
 Reading helps. The call is faster. Our admissions desk answers
 24×7 — confidential and unhurried.
 </p>
 <a
 href={telLink}
 className="text-teal font-medium text-sm hover:text-teal-dark transition-colors"
 >
 {SITE.phone} →
 </a>
 </div>
 </div>
 </aside>

 <article className="lg:col-span-8 max-w-3xl">
 {pillar.sections.map((section, sIdx) => (
 <section key={section.id} id={section.id} className={sIdx > 0 ? 'mt-20': ''}>
 <FadeIn>
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-3">
 {section.eyebrow}
 </div>
 <h2 className="font-display text-[30px] md:text-[40px] leading-[1.1] text-ink mb-2">
 {section.heading}
 </h2>
 </FadeIn>
 <FadeIn delay={0.05}>
 <div className="mt-6">
 {section.body.map((block, i) => renderBlock(block, i))}
 </div>
 </FadeIn>
 </section>
 ))}
 </article>
 </div>
 </div>
 </section>

 {/* CLUSTER — child guides under this pillar */}
 <section className="bg-snow py-24 md:py-32 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <div className="max-w-2xl mb-12 md:mb-14">
 <FadeIn>
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-4">
 Inside this hub
 </div>
 <h2 className="font-display text-[32px] md:text-[42px] leading-[1.1] text-ink mb-5">
 {pillar.cluster.heading}
 </h2>
 <p className="text-[17px] md:text-[18px] leading-[1.7] text-body">
 {pillar.cluster.intro}
 </p>
 </FadeIn>
 </div>

 <ol className="border-t border-border-light">
 {pillar.cluster.items.map((item, i) => {
 const isUpcoming = item.status === 'upcoming';
 const inner = (
 <div className="py-7 md:py-9 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10 items-start">
 <div className="md:col-span-4 flex gap-5">
 <span className="font-mono text-xs text-muted pt-1.5 shrink-0 w-6 tabular-nums">
 {String(i + 1).padStart(2, '0')}
 </span>
 <h3
 className={`font-display text-[20px] md:text-[24px] leading-tight ${
 isUpcoming ? 'text-muted': 'text-ink group-hover:text-teal'
 } transition-colors`}
 >
 {item.title}
 </h3>
 </div>
 <div className="md:col-span-7 md:pt-2">
 <p className="text-[15.5px] md:text-[16px] leading-[1.65] text-body">
 {item.blurb}
 </p>
 </div>
 <div className="md:col-span-1 md:pt-2 flex md:justify-end">
 {isUpcoming ? (
 <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
 In preparation
 </span>
 ): (
 <svg
 width="18"
 height="18"
 viewBox="0 0 16 16"
 fill="none"
 aria-hidden
 className="text-muted group-hover:text-teal transition-all -translate-x-1 group-hover:translate-x-0"
 >
 <path
 d="M5 8H11M11 8L8 5M11 8L8 11"
 stroke="currentColor"
 strokeWidth="1.6"
 strokeLinecap="round"
 strokeLinejoin="round"
 />
 </svg>
 )}
 </div>
 </div>
 );
 return (
 <li key={item.title} className="border-b border-border-light">
 {isUpcoming ? (
 <div className="block">{inner}</div>
 ): (
 <Link
 href={item.href}
 className="group block hover:bg-white/60 transition-colors"
 >
 {inner}
 </Link>
 )}
 </li>
 );
 })}
 </ol>
 </div>
 </section>

 {/* SIBLING PILLARS + TREATMENT BRIDGE — semantic loop */}
 <section className="bg-white py-24 md:py-32 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
 {/* Siblings */}
 <div>
 <FadeIn>
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-4">
 Other resource hubs
 </div>
 <h3 className="font-display text-[26px] md:text-[32px] leading-[1.1] text-ink mb-7">
 Continue across the topic.
 </h3>
 </FadeIn>
 <ul className="space-y-3">
 {pillar.siblings.map((s) => (
 <li key={s.href}>
 <Link
 href={s.href}
 className="group flex items-start gap-4 rounded-card border border-border-light bg-white hover:border-teal hover:bg-teal-muted/30 px-6 py-5 transition-all"
 >
 <div className="flex-1">
 <div className="font-display text-[18px] text-ink group-hover:text-teal transition-colors">
 {s.title}
 </div>
 <p className="text-[14px] leading-[1.55] text-body mt-1">
 {s.blurb}
 </p>
 </div>
 <svg
 width="14"
 height="14"
 viewBox="0 0 16 16"
 fill="none"
 aria-hidden
 className="mt-1.5 text-muted group-hover:text-teal transition-colors shrink-0"
 >
 <path
 d="M5 8H11M11 8L8 5M11 8L8 11"
 stroke="currentColor"
 strokeWidth="1.6"
 strokeLinecap="round"
 strokeLinejoin="round"
 />
 </svg>
 </Link>
 </li>
 ))}
 </ul>
 </div>

 {/* Treatment bridge */}
 <div>
 <FadeIn>
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-4">
 When you are ready for treatment
 </div>
 <h3 className="font-display text-[26px] md:text-[32px] leading-[1.1] text-ink mb-7">
 Pathways into care.
 </h3>
 </FadeIn>
 <ul className="space-y-3">
 {pillar.treatmentBridge.map((s) => (
 <li key={s.href}>
 <Link
 href={s.href}
 className="group flex items-start gap-4 rounded-card bg-snow hover:bg-teal-muted/40 px-6 py-5 transition-all"
 >
 <div className="flex-1">
 <div className="font-display text-[18px] text-ink group-hover:text-teal transition-colors">
 {s.title}
 </div>
 <p className="text-[14px] leading-[1.55] text-body mt-1">
 {s.blurb}
 </p>
 </div>
 <svg
 width="14"
 height="14"
 viewBox="0 0 16 16"
 fill="none"
 aria-hidden
 className="mt-1.5 text-muted group-hover:text-teal transition-colors shrink-0"
 >
 <path
 d="M5 8H11M11 8L8 5M11 8L8 11"
 stroke="currentColor"
 strokeWidth="1.6"
 strokeLinecap="round"
 strokeLinejoin="round"
 />
 </svg>
 </Link>
 </li>
 ))}
 </ul>
 </div>
 </div>
 </div>
 </section>

 {/* FAQ */}
 <section className="bg-snow py-24 md:py-32 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <FadeIn>
 <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16">
 <h2 className="font-display text-[clamp(28px,4.5vw,48px)] leading-[1.05] text-ink max-w-2xl">
 Questions families ask about this.
 </h2>
 <div className="md:text-right shrink-0">
 <div className="font-mono text-xs uppercase tracking-widest text-muted mb-1">
 FAQ
 </div>
 <div className="font-display text-2xl text-ink">
 {pillar.faqs.length} answers
 </div>
 </div>
 </div>
 </FadeIn>
 <FadeIn delay={0.1}>
 <FAQ questions={pillar.faqs} />
 </FadeIn>
 </div>
 </section>

 {/* CONTACT */}
 <section className="bg-white py-24 md:py-32 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
 <div className="lg:col-span-5">
 <FadeIn>
 <div className="lg:sticky lg:top-28">
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-4">
 If reading is not enough
 </div>
 <h2 className="font-display text-4xl md:text-5xl text-ink leading-[1.05] mb-6">
 Leave your number.
 <br />
 <span className="text-teal">We call within 15 minutes.</span>
 </h2>
 <p className="text-[17px] md:text-[18px] leading-[1.7] text-body max-w-md">
 Our admissions counsellor returns the call confidentially and
 without pressure. The line is staffed 24×7 if you would rather
 speak now.
 </p>
 </div>
 </FadeIn>
 </div>
 <div className="lg:col-span-7">
 <FadeIn delay={0.08}>
 <ContactForm source={`pillar/${pillar.slug}`} />
 </FadeIn>
 </div>
 </div>
 </div>
 </section>

 {/* FINAL CTA */}
 <section className="bg-ink text-white relative overflow-hidden">
 <AnimatedBlob />
 <div className="relative max-w-container mx-auto px-5 md:px-6 py-24 md:py-32 text-center">
 <FadeIn>
 <h2 className="font-display text-[clamp(32px,6vw,72px)] leading-[1.05] tracking-[-0.02em] max-w-4xl mx-auto">
 You have done the reading.
 <br />
 <span className="text-teal-sage">The call is the next step.</span>
 </h2>
 </FadeIn>
 <FadeIn delay={0.15}>
 <div className="mt-10">
 <Button href={telLink} variant="white" size="lg" withArrow>
 Call {SITE.phone}
 </Button>
 </div>
 </FadeIn>
 <FadeIn delay={0.25}>
 <p className="mt-8 text-sm text-white/50 tracking-wide">
 Confidential · Government approved · 24×7
 </p>
 </FadeIn>
 </div>
 </section>
 </>
 );
}
