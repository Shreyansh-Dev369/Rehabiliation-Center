'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Button } from '@/components/Button';
import { ContactForm } from '@/components/ContactForm';
import { FAQSchema, BreadcrumbSchema } from '@/components/SchemaOrg';
import { SITE, telLink, waLink } from '@/lib/site';
import {
  IconCompass,
  IconShield,
  IconFamily,
  IconHeart,
  IconClock,
  IconSpeech,
} from '@/components/SketchIcons';

export type EditorialSection = {
  id: string;
  title: string;
  subsections?: {
    title?: string;
    paragraphs: React.ReactNode[];
    list?: {
      type: 'ul' | 'ol';
      items: string[];
    };
  }[];
  paragraphs?: React.ReactNode[];
  list?: {
    type: 'ul' | 'ol';
    items: string[];
  };
  highlightQuote?: string;
};

export type EditorialBlogProps = {
  slug: string;
  canonicalUrl: string;
  category: string;
  readMins: number;
  title: string;
  leadParagraph: React.ReactNode;
  leadParagraph2?: React.ReactNode;
  leadParagraph3?: React.ReactNode;
  heroImage: string;
  heroImageAlt: string;
  sections: EditorialSection[];
  conclusion: React.ReactNode[];
  faqs: { q: string; a: string }[];
  relatedPages?: { title: string; href: string }[];
  relatedArticles?: {
    slug: string;
    title: string;
    excerpt: string;
    image: string;
    readMins: number;
    category: string;
    href?: string;
  }[];
};

export function EditorialBlogTemplate({
  canonicalUrl,
  category,
  readMins,
  title,
  leadParagraph,
  leadParagraph2,
  leadParagraph3,
  heroImage,
  heroImageAlt,
  sections,
  conclusion,
  faqs,
  relatedPages = [
    { title: 'Rehabilitation Centre in Noida', href: '/rehab-centre-noida' },
    { title: 'Nasha Mukti Kendra Noida', href: '/nasha-mukti-kendra-noida' },
    { title: 'De-Addiction Counselling', href: '/de-addiction-counselling' },
    { title: 'Prescription Drug Addiction', href: '/prescription-drug-addiction' },
    { title: 'Admission Process', href: '/admission-process' },
    { title: 'Facilities & Care', href: '/facilities' },
  ],
  relatedArticles = [],
}: EditorialBlogProps) {
  const prefersReducedMotion = useReducedMotion();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const breadcrumbs = [
    { name: 'Home', href: '/' },
    { name: 'Blog', href: '/blog' },
    { name: title, href: canonicalUrl },
  ];

  const tocItems = sections.map((s, i) => ({
    id: s.id,
    title: s.title,
    number: String(i + 1).padStart(2, '0'),
  }));

  return (
    <>
      <BreadcrumbSchema items={breadcrumbs} />
      <FAQSchema questions={faqs} />

      {/* JSON-LD Article Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: title,
            image: [`${SITE.url}${heroImage}`],
            publisher: {
              '@type': 'MedicalOrganization',
              name: SITE.name,
              url: SITE.url,
              logo: {
                '@type': 'ImageObject',
                url: `${SITE.url}/logo-light-bg.png`,
              },
            },
            mainEntityOfPage: {
              '@type': 'WebPage',
              '@id': `${SITE.url}${canonicalUrl}`,
            },
            articleSection: category,
            inLanguage: 'en-IN',
          }),
        }}
      />

      {/* ========================================================
          HERO SECTION — Premium Editorial Composition
          ======================================================== */}
      <header className="relative bg-warm-white border-b border-border-light pt-8 md:pt-14 pb-12 md:pb-16 overflow-hidden">
        {/* Subtle decorative background watermark lines */}
        <div className="absolute inset-0 pointer-events-none opacity-40">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <defs>
              <pattern id="editorial-grid" width="48" height="48" patternUnits="userSpaceOnUse">
                <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#E5E0D8" strokeWidth="0.6" strokeDasharray="3 3" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#editorial-grid)" />
          </svg>
        </div>

        <div className="relative max-w-container mx-auto px-5 md:px-6">
          <Breadcrumbs items={breadcrumbs} />

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Editorial Metadata & Title */}
            <motion.div
              className="lg:col-span-7 flex flex-col justify-center"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Category Pill + Article Metadata */}
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <span className="inline-flex items-center gap-2 rounded-full border border-teal/20 bg-teal-muted/70 px-3.5 py-1 text-[11px] font-mono uppercase tracking-widest text-teal font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal" />
                  {category}
                </span>
                <span className="text-muted/60 text-sm">·</span>
                <span className="text-xs font-mono uppercase tracking-wider text-muted font-medium">
                  SimranShri Rehabilitation Centre
                </span>
                <span className="text-muted/60 text-sm">·</span>
                <span className="text-xs font-mono uppercase tracking-wider text-muted flex items-center gap-1.5 font-medium">
                  <IconClock size={14} className="text-teal inline" />
                  {readMins} min read
                </span>
              </div>

              {/* Editorial H1 Article Title */}
              <h1 className="font-display text-[clamp(28px,4.2vw,50px)] leading-[1.12] tracking-[-0.02em] text-ink mb-6">
                {title}
              </h1>

              {/* Hand-drawn accent rule under title */}
              <div className="w-24 h-1 bg-gradient-to-r from-teal to-teal-sage rounded-full mb-6" />

              {/* Lead Paragraph / Editorial Abstract */}
              <div className="text-[17.5px] md:text-[19px] leading-[1.75] text-body font-normal text-near-black border-l-2 border-teal/40 pl-5">
                {leadParagraph}
              </div>

              {leadParagraph2 && (
                <div className="mt-4 text-[16.5px] md:text-[17.5px] leading-[1.75] text-body pl-5">
                  {leadParagraph2}
                </div>
              )}

              {leadParagraph3 && (
                <div className="mt-4 text-[16.5px] md:text-[17.5px] leading-[1.75] text-body pl-5">
                  {leadParagraph3}
                </div>
              )}
            </motion.div>

            {/* Right Editorial Image Frame */}
            <motion.div
              className="lg:col-span-5 relative"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="relative group">
                {/* Subtle paper offset frame layer */}
                <div
                  aria-hidden="true"
                  className="absolute -inset-2.5 rounded-[26px] bg-gradient-to-br from-teal-muted/70 via-warm-white to-teal/10 border border-teal/20 -rotate-1 group-hover:rotate-0 transition-transform duration-500"
                />

                {/* Main image container */}
                <div className="relative rounded-[22px] overflow-hidden bg-white border border-border-cool/60 shadow-[0_12px_36px_rgba(74,28,51,0.08)]">
                  <div className="relative aspect-[16/10] md:aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={heroImage}
                      alt={heroImageAlt}
                      fill
                      priority
                      sizes="(min-width: 1024px) 40vw, 100vw"
                      className="object-cover object-center group-hover:scale-[1.02] transition-transform duration-700 ease-out"
                    />
                  </div>

                  {/* Editorial Caption Bar */}
                  <div className="p-4 bg-white/95 border-t border-border-light flex items-center justify-between text-[11px] font-mono text-muted uppercase tracking-wider">
                    <span className="flex items-center gap-1.5 text-teal font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-teal animate-pulse" />
                      SimranShri Visual Archive
                    </span>
                    <span>Editorial Guide</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </header>

      {/* ========================================================
          ARTICLE BODY & TOC SIDEBAR
          ======================================================== */}
      <div className="bg-white py-14 md:py-20 border-b border-border-light">
        <div className="max-w-container mx-auto px-5 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            
            {/* STICKY SIDEBAR (Desktop) */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
              {/* Table of Contents Card */}
              <nav
                aria-label="Table of Contents"
                className="rounded-card border border-border-light bg-warm-white/60 p-6 md:p-7 shadow-[0_2px_12px_rgba(0,0,0,0.02)]"
              >
                <div className="flex items-center gap-2 mb-5 font-mono text-[11px] uppercase tracking-widest text-teal font-semibold">
                  <IconCompass size={18} className="text-teal" />
                  <span>In This Article</span>
                </div>
                <ol className="space-y-3">
                  {tocItems.map((item) => (
                    <li key={item.id} className="flex items-baseline gap-3 text-[14px] leading-snug">
                      <span className="font-mono text-[11px] text-muted shrink-0 tabular-nums font-medium">
                        {item.number}
                      </span>
                      <a
                        href={`#${item.id}`}
                        className="text-body hover:text-teal font-medium transition-colors hover:underline underline-offset-4"
                      >
                        {item.title}
                      </a>
                    </li>
                  ))}
                  <li className="flex items-baseline gap-3 text-[14px] leading-snug pt-1 border-t border-border-light">
                    <span className="font-mono text-[11px] text-teal shrink-0 tabular-nums font-bold">
                      FAQ
                    </span>
                    <a
                      href="#faq-section"
                      className="text-body hover:text-teal font-medium transition-colors hover:underline underline-offset-4"
                    >
                      Frequently Asked Questions
                    </a>
                  </li>
                </ol>
              </nav>

              {/* Quick Admissions Guidance Callout */}
              <div className="rounded-card border border-teal/20 bg-gradient-to-br from-teal-muted/40 via-white to-warm-white p-6 shadow-[0_4px_20px_rgba(200,78,133,0.06)]">
                <div className="flex items-center gap-2 mb-3 text-teal font-mono text-[10px] uppercase tracking-widest font-semibold">
                  <IconShield size={16} className="text-teal" />
                  <span>Confidential Admissions</span>
                </div>
                <h3 className="font-display text-lg text-ink leading-snug mb-2">
                  Need immediate support?
                </h3>
                <p className="text-[13.5px] leading-relaxed text-body mb-5">
                  Our clinical admissions desk provides 24/7 confidential assessment, treatment planning, and family guidance.
                </p>
                <div className="flex flex-col gap-2.5">
                  <Button href={telLink} variant="primary" className="w-full justify-center text-xs py-2.5">
                    Call Admissions {SITE.phone}
                  </Button>
                  <Button
                    href={waLink(`Hi, I am reading "${title}" and would like admission guidance.`)}
                    variant="secondary"
                    className="w-full justify-center text-xs py-2.5"
                  >
                    WhatsApp Admissions
                  </Button>
                </div>
              </div>

              {/* Internal Resource Links */}
              <div className="rounded-card border border-border-light bg-white p-6">
                <div className="font-mono text-[10px] uppercase tracking-widest text-muted mb-4 font-semibold">
                  Related Care Services
                </div>
                <div className="flex flex-col space-y-2">
                  {relatedPages.map((page) => (
                    <Link
                      key={page.href}
                      href={page.href}
                      className="group flex items-center justify-between text-[13.5px] text-body hover:text-teal transition-colors py-1.5 border-b border-border-light/70 last:border-0"
                    >
                      <span>{page.title}</span>
                      <span className="text-muted group-hover:text-teal transition-transform group-hover:translate-x-1 font-mono text-xs">
                        →
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </aside>

            {/* MAIN ARTICLE CONTENT */}
            <article className="lg:col-span-8 max-w-3xl">
              <div className="space-y-12">
                {sections.map((section, sIdx) => {
                  const sectionNum = String(sIdx + 1).padStart(2, '0');
                  return (
                    <section key={section.id} id={section.id} className="scroll-mt-24">
                      {/* Section H2 Header with subtle editorial accent */}
                      <div className="pb-3 mb-6 border-b border-border-light flex items-baseline gap-3">
                        <span className="font-mono text-xs text-teal font-bold tracking-wider">
                          [{sectionNum}]
                        </span>
                        <h2 className="font-display text-[26px] md:text-[32px] leading-[1.2] text-ink">
                          {section.title}
                        </h2>
                      </div>

                      {/* Section Top Paragraphs */}
                      {section.paragraphs && (
                        <div className="space-y-5 mb-6">
                          {section.paragraphs.map((p, pIdx) => (
                            <div
                              key={pIdx}
                              className="text-[17px] md:text-[18px] leading-[1.8] text-body"
                            >
                              {p}
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Section Top List */}
                      {section.list && (
                        <div className="my-6 pl-2">
                          {section.list.type === 'ol' ? (
                            <ol className="space-y-3 pl-6 list-decimal marker:text-teal marker:font-mono marker:font-bold text-[16.5px] md:text-[17.5px] leading-[1.75] text-body">
                              {section.list.items.map((item, iIdx) => (
                                <li key={iIdx} className="pl-1">
                                  {item}
                                </li>
                              ))}
                            </ol>
                          ) : (
                            <ul className="space-y-3 pl-6 list-disc marker:text-teal text-[16.5px] md:text-[17.5px] leading-[1.75] text-body">
                              {section.list.items.map((item, iIdx) => (
                                <li key={iIdx} className="pl-1">
                                  {item}
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      )}

                      {/* Optional Highlight Pull Quote */}
                      {section.highlightQuote && (
                        <blockquote className="my-8 pl-6 pr-4 py-4 border-l-3 border-teal bg-teal-muted/20 rounded-r-card">
                          <p className="font-display text-[20px] md:text-[23px] leading-[1.4] text-ink italic">
                            &ldquo;{section.highlightQuote}&rdquo;
                          </p>
                        </blockquote>
                      )}

                      {/* Subsections (H3) */}
                      {section.subsections && section.subsections.length > 0 && (
                        <div className="mt-8 space-y-8 pl-0 md:pl-2">
                          {section.subsections.map((sub, subIdx) => (
                            <div key={subIdx} className="space-y-4">
                              {sub.title && (
                                <h3 className="font-display text-[20px] md:text-[22px] leading-[1.3] text-ink font-semibold flex items-center gap-2">
                                  <span className="w-2 h-2 rounded-full bg-teal/60 inline-block shrink-0" />
                                  {sub.title}
                                </h3>
                              )}

                              {sub.paragraphs.map((subP, subPIdx) => (
                                <div
                                  key={subPIdx}
                                  className="text-[17px] md:text-[18px] leading-[1.8] text-body"
                                >
                                  {subP}
                                </div>
                              ))}

                              {sub.list && (
                                <div className="my-5 pl-2">
                                  {sub.list.type === 'ol' ? (
                                    <ol className="space-y-3 pl-6 list-decimal marker:text-teal marker:font-mono marker:font-bold text-[16.5px] md:text-[17.5px] leading-[1.75] text-body">
                                      {sub.list.items.map((item, iIdx) => (
                                        <li key={iIdx} className="pl-1">
                                          {item}
                                        </li>
                                      ))}
                                    </ol>
                                  ) : (
                                    <ul className="space-y-3 pl-6 list-disc marker:text-teal text-[16.5px] md:text-[17.5px] leading-[1.75] text-body">
                                      {sub.list.items.map((item, iIdx) => (
                                        <li key={iIdx} className="pl-1">
                                          {item}
                                        </li>
                                      ))}
                                    </ul>
                                  )}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </section>
                  );
                })}

                {/* CONCLUSION SECTION */}
                <section className="pt-8 border-t border-border-light">
                  <div className="pb-3 mb-6 border-b border-border-light flex items-baseline gap-3">
                    <span className="font-mono text-xs text-teal font-bold tracking-wider">
                      [SUMMARY]
                    </span>
                    <h2 className="font-display text-[26px] md:text-[32px] leading-[1.2] text-ink">
                      Conclusion
                    </h2>
                  </div>
                  <div className="space-y-5">
                    {conclusion.map((c, cIdx) => (
                      <div
                        key={cIdx}
                        className="text-[17px] md:text-[18px] leading-[1.8] text-body"
                      >
                        {c}
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </article>
          </div>
        </div>
      </div>

      {/* ========================================================
          FREQUENTLY ASKED QUESTIONS (ACCESSIBLE ACCORDION)
          ======================================================== */}
      <section id="faq-section" className="bg-warm-white py-16 md:py-24 border-b border-border-light">
        <div className="max-w-container mx-auto px-5 md:px-6">
          <div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
            <span className="inline-flex items-center gap-2 rounded-full border border-teal/20 bg-white px-4 py-1.5 text-xs font-mono uppercase tracking-widest text-teal font-medium mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-teal" />
              Expert Answers
            </span>
            <h2 className="font-display text-[32px] md:text-[42px] leading-[1.15] text-ink tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-body text-[16px] md:text-[17px] mt-3">
              Clear, transparent answers regarding addiction treatment and rehabilitation options.
            </p>
          </div>

          <div className="max-w-3xl mx-auto bg-white rounded-card border border-border-light p-6 md:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.03)]">
            <ul className="divide-y divide-border-light">
              {faqs.map((faq, i) => {
                const isOpen = openFaqIndex === i;
                const num = String(i + 1).padStart(2, '0');
                return (
                  <li key={i} className="py-5 md:py-6 first:pt-0 last:pb-0">
                    <button
                      type="button"
                      className="w-full flex items-start justify-between gap-4 text-left group"
                      onClick={() => setOpenFaqIndex(isOpen ? null : i)}
                      aria-expanded={isOpen}
                    >
                      <div className="flex items-start gap-3 md:gap-4">
                        <span className="font-mono text-sm md:text-base text-teal font-semibold pt-0.5 shrink-0">
                          {num}.
                        </span>
                        <span
                          className={`font-display text-[18px] md:text-[21px] leading-[1.3] transition-colors ${
                            isOpen ? 'text-teal' : 'text-ink group-hover:text-teal'
                          }`}
                        >
                          {faq.q}
                        </span>
                      </div>
                      <span
                        className={`shrink-0 mt-1 w-6 h-6 rounded-full border flex items-center justify-center transition-all ${
                          isOpen
                            ? 'border-teal bg-teal text-white rotate-45'
                            : 'border-border-cool text-muted group-hover:border-teal group-hover:text-teal'
                        }`}
                        aria-hidden="true"
                      >
                        +
                      </span>
                    </button>

                    <div
                      className={`grid transition-[grid-template-rows,opacity,margin] duration-300 ease-out ${
                        isOpen ? 'grid-rows-[1fr] opacity-100 mt-4' : 'grid-rows-[0fr] opacity-0 mt-0'
                      }`}
                    >
                      <div className="overflow-hidden pl-7 md:pl-9 pr-2">
                        <p className="text-[16px] md:text-[16.5px] text-body leading-[1.75]">
                          {faq.a}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* ========================================================
          CONFIDENTIAL CONTACT & ADMISSIONS SECTION
          ======================================================== */}
      <section className="bg-white py-16 md:py-24 border-b border-border-light">
        <div className="max-w-container mx-auto px-5 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <span className="font-mono text-[11px] uppercase tracking-widest text-teal mb-3 block font-semibold">
                SimranShri Support Desk
              </span>
              <h2 className="font-display text-[32px] md:text-[40px] leading-[1.12] text-ink mb-5">
                Take the Next Step Towards Recovery.
              </h2>
              <p className="text-[16px] md:text-[17px] leading-[1.7] text-body mb-8">
                Reading is an essential first step. When you are ready, our experienced admissions team is available 24/7 to guide you through evaluation, admissions, and family counseling.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button href={telLink} variant="primary" size="lg">
                  Call {SITE.phone}
                </Button>
                <Button href={waLink(`Hi, I read "${title}" and want admission guidance.`)} variant="secondary" size="lg">
                  WhatsApp Admissions
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm source={`article/${canonicalUrl}`} />
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          RELATED ARTICLES (If available)
          ======================================================== */}
      {relatedArticles.length > 0 && (
        <section className="bg-warm-white/60 py-16 md:py-20">
          <div className="max-w-container mx-auto px-5 md:px-6">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-widest text-teal mb-2 block font-semibold">
                  Recommended Reading
                </span>
                <h2 className="font-display text-[28px] md:text-[36px] text-ink">
                  Related Guides & Articles
                </h2>
              </div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-teal font-medium text-sm hover:gap-3 transition-all"
              >
                All articles →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedArticles.map((art) => (
                <Link
                  key={art.slug}
                  href={art.href || `/blog/${art.slug}`}
                  className="group rounded-card overflow-hidden bg-white border border-border-light hover:border-teal hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(200,78,133,0.08)] transition-all flex flex-col"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-snow">
                    <Image
                      src={art.image}
                      alt={art.title}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-2 text-[11px] font-mono uppercase tracking-widest text-teal font-medium">
                        <span>{art.category}</span>
                        <span className="text-muted">·</span>
                        <span className="text-muted">{art.readMins} min read</span>
                      </div>
                      <h3 className="font-display text-[19px] leading-[1.25] text-ink mb-3 group-hover:text-teal transition-colors">
                        {art.title}
                      </h3>
                      <p className="text-[14px] leading-[1.6] text-body line-clamp-2">
                        {art.excerpt}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-border-light/60 flex items-center text-xs text-teal font-semibold">
                      Read Guide →
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
