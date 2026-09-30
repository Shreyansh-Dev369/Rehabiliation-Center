'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { FadeIn } from '@/components/ui/pulse-section';
import { blogPosts, blogCategories, type BlogCategory } from '@/lib/blog/posts';

const breadcrumbItems = [
  { name: 'Home', href: '/' },
  { name: 'Blog', href: '/blog' },
];

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function BlogIndexClient() {
  const [activeCategory, setActiveCategory] = useState<BlogCategory | 'All'>('All');

  const featured = blogPosts[0];
  const rest = blogPosts.slice(1);

  const filtered =
    activeCategory === 'All' ? rest : rest.filter((p) => p.category === activeCategory);

  return (
    <>
      {/* HERO */}
      <section className="bg-white pt-12 md:pt-16 pb-10 md:pb-12 border-b border-border-light">
        <div className="max-w-container mx-auto px-5 md:px-6">
          <Breadcrumbs items={breadcrumbItems} />

          <div className="max-w-3xl mt-6">
            <FadeIn>
              <div className="inline-flex items-center gap-2 rounded-full border border-teal/20 bg-teal-muted px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-teal mb-7">
                <span className="w-1.5 h-1.5 rounded-full bg-teal" />
                Blog
              </div>
            </FadeIn>
            <FadeIn delay={0.05}>
              <h1 className="font-display text-[clamp(36px,5.5vw,64px)] leading-[1.02] tracking-[-0.02em] text-ink mb-6">
                Recovery guides written for families, not clinicians.
              </h1>
            </FadeIn>
            <FadeIn delay={0.1}>
              <p className="text-lg md:text-xl text-body leading-relaxed">
                Honest, plain-English writing on alcohol and drug addiction — for the people who
                are actually calling rehabilitation centres at 2 AM looking for answers.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* FEATURED POST */}
      <section className="bg-white py-16 md:py-20 border-b border-border-light">
        <div className="max-w-container mx-auto px-5 md:px-6">
          <FadeIn>
            <Link
              href={featured.href || `/blog/${featured.slug}`}
              className="group block rounded-card overflow-hidden border border-border-light hover:border-teal transition-all"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-7 relative aspect-[4/3] lg:aspect-auto lg:min-h-[420px] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={featured.image}
                    alt={featured.title}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                  />
                </div>
                <div className="lg:col-span-5 p-8 md:p-10 lg:p-12 flex flex-col justify-center bg-white">
                  <div className="flex items-center gap-3 mb-5">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-teal">
                      Featured · {featured.category}
                    </span>
                    <span className="text-muted text-xs">·</span>
                    <span className="text-muted text-xs">{featured.readMins} min read</span>
                  </div>
                  <h2 className="font-display text-[28px] md:text-[36px] leading-[1.1] text-ink mb-5 group-hover:text-teal transition-colors">
                    {featured.title}
                  </h2>
                  <p className="text-[15.5px] leading-[1.65] text-body mb-6">{featured.excerpt}</p>
                  <div className="flex items-center justify-between text-[13px] text-muted">
                    <span>{formatDate(featured.publishedISO)}</span>
                    <span className="flex items-center gap-2 text-teal font-medium">
                      Read article
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden className="transition-transform group-hover:translate-x-1">
                        <path d="M5 8H11M11 8L8 5M11 8L8 11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* CATEGORY FILTER + GRID */}
      <section className="bg-snow py-16 md:py-24">
        <div className="max-w-container mx-auto px-5 md:px-6">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 md:mb-12">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-3">
                All articles
              </div>
              <h2 className="font-display text-[32px] md:text-[40px] leading-[1.1] text-ink">
                {filtered.length} article{filtered.length === 1 ? '' : 's'}
                {activeCategory !== 'All' && (
                  <span className="text-muted"> in {activeCategory}</span>
                )}
              </h2>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 md:gap-3 mb-10">
            {(['All', ...blogCategories] as const).map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-teal text-white shadow-[0_4px_14px_rgba(200, 78, 133,0.25)]'
                      : 'bg-white text-body border border-border-light hover:border-teal hover:text-teal'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((post) => (
              <Link
                key={post.slug}
                href={post.href || `/blog/${post.slug}`}
                className="group rounded-card overflow-hidden bg-white border border-border-light hover:border-teal hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(200, 78, 133,0.08)] transition-all"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={post.image}
                    alt={post.title}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                  />
                </div>
                <div className="p-6 md:p-7">
                  <div className="flex items-center gap-3 mb-3 text-[11px] font-mono uppercase tracking-widest text-teal">
                    <span>{post.category}</span>
                    <span className="text-muted">·</span>
                    <span className="text-muted">{post.readMins} min</span>
                  </div>
                  <h3 className="font-display text-[20px] md:text-[22px] leading-[1.2] text-ink mb-3 group-hover:text-teal transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-[14.5px] leading-[1.6] text-body mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="text-[12px] text-muted">{formatDate(post.publishedISO)}</div>
                </div>
              </Link>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20 text-muted">
              No articles in this category yet.
            </div>
          )}
        </div>
      </section>
    </>
  );
}
