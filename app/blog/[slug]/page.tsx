import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Button } from '@/components/Button';
import { FadeIn } from '@/components/ui/pulse-section';
import { ContactForm } from '@/components/ContactForm';
import { AnimatedBlob } from '@/components/ui/animated-blob';
import { BreadcrumbSchema } from '@/components/SchemaOrg';
import { BlogArticleRenderer, BlogTOC } from '@/components/blog/BlogArticleRenderer';
import { getArticle, getAllArticleSlugs } from '@/lib/blog/registry';
import { blogPosts } from '@/lib/blog/posts';
import { SITE, telLink, waLink } from '@/lib/site';

type Params = { params: { slug: string } };

export function generateStaticParams() {
 return getAllArticleSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: Params): Metadata {
 const article = getArticle(params.slug);
 if (!article) return { title: 'Article not found' };

 return {
 title: `${article.title} | SimranShri Blog`,
 description: article.excerpt,
 keywords: article.keywords,
 alternates: { canonical: `${SITE.url}/blog/${article.slug}` },
 openGraph: {
 title: article.title,
 description: article.excerpt,
 type: 'article',
 publishedTime: article.publishedISO,
 authors: [article.author.name],
 images: [{ url: article.image, alt: article.title }],
 },
 twitter: {
 card: 'summary_large_image',
 title: article.title,
 description: article.excerpt,
 images: [article.image],
 },
 };
}

function formatDate(iso: string): string {
 return new Date(iso).toLocaleDateString('en-IN', {
 year: 'numeric',
 month: 'long',
 day: 'numeric',
 });
}

function ArticleJsonLd({ article }: { article: ReturnType<typeof getArticle> }) {
 if (!article) return null;
 const data = {
 '@context': 'https://schema.org',
 '@type': 'Article',
 headline: article.title,
 description: article.excerpt,
 image: article.image,
 datePublished: article.publishedISO,
 dateModified: article.publishedISO,
 author: {
 '@type': 'Person',
 name: article.author.name,
 },
 publisher: {
 '@type': 'clinicalOrganization',
 name: SITE.name,
 url: SITE.url,
 },
 mainEntityOfPage: {
 '@type': 'WebPage',
 '@id': `${SITE.url}/blog/${article.slug}`,
 },
 articleSection: article.category,
 keywords: article.keywords.join(', '),
 };
 return (
 <script
 type="application/ld+json"
 dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
 />
 );
}

export default function BlogPostPage({ params }: Params) {
 const article = getArticle(params.slug);
 if (!article) notFound();

 const breadcrumbs = [
 { name: 'Home', href: '/' },
 { name: 'Blog', href: '/blog' },
 { name: article.title, href: `/blog/${article.slug}` },
 ];

 // Build related post cards
 const relatedPosts = article.relatedSlugs.map((slug) => blogPosts.find((p) => p.slug === slug)).filter((p): p is NonNullable<typeof p> => Boolean(p));

 return (
 <>
 <BreadcrumbSchema items={breadcrumbs} />
 <ArticleJsonLd article={article} />

 {/* HERO */}
 <section className="bg-white pt-12 md:pt-16 pb-10 md:pb-12 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <Breadcrumbs items={breadcrumbs} />

 <div className="max-w-4xl mt-6">
 <FadeIn>
 <div className="flex items-center gap-3 mb-6 text-[11px] font-mono uppercase tracking-widest">
 <span className="text-teal">{article.category}</span>
 <span className="text-muted">·</span>
 <span className="text-muted">{article.readMins} min read</span>
 <span className="text-muted">·</span>
 <span className="text-muted">{formatDate(article.publishedISO)}</span>
 </div>
 </FadeIn>
 <FadeIn delay={0.05}>
 <h1 className="font-display text-[clamp(32px,5.5vw,56px)] leading-[1.05] tracking-[-0.02em] text-ink mb-6">
 {article.title}
 </h1>
 </FadeIn>
 <FadeIn delay={0.1}>
 <p className="text-lg md:text-xl text-body leading-relaxed max-w-3xl">
 {article.dek}
 </p>
 </FadeIn>
 </div>
 </div>
 </section>

 {/* HERO IMAGE */}
 <section className="bg-white pt-2 pb-10 md:pb-14 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <FadeIn>
 <div className="relative aspect-[16/9] md:aspect-[21/9] rounded-card overflow-hidden bg-snow">
 <Image
 src={article.image}
 alt={article.title}
 fill
 priority
 sizes="(min-width: 768px) 90vw, 100vw"
 className="absolute inset-0 w-full h-full object-cover"
 />
 </div>
 </FadeIn>
 </div>
 </section>

 {/* BODY with TOC sidebar */}
 <section className="bg-white py-14 md:py-20 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
 {/* TOC — sticky sidebar on desktop */}
 <aside className="lg:col-span-4">
 <div className="lg:sticky lg:top-28 space-y-6">
 <BlogTOC toc={article.toc} />

 {/* Author card */}
 <div className="rounded-card border border-border-light bg-white p-6">
 <div className="font-mono text-[10px] uppercase tracking-widest text-teal mb-3">
 Written by
 </div>
 <div className="font-display text-lg text-ink leading-tight">
 {article.author.name}
 </div>
 <div className="text-xs text-muted mt-1 mb-3">{article.author.role}</div>
 <p className="text-[13.5px] leading-[1.55] text-body">{article.author.bio}</p>
 {article.reviewer && (
 <div className="mt-5 pt-5 border-t border-border-light">
 <div className="font-mono text-[10px] uppercase tracking-widest text-muted mb-2">
 clinically reviewed by
 </div>
 <div className="font-display text-[15px] text-ink">{article.reviewer.name}</div>
 <div className="text-xs text-muted mt-0.5">{article.reviewer.role}</div>
 </div>
 )}
 </div>
 </div>
 </aside>

 {/* Article body */}
 <article className="lg:col-span-8 max-w-2xl">
 <BlogArticleRenderer body={article.body} />

 {/* Key takeaways */}
 <div className="mt-14 rounded-card border border-teal/20 bg-teal-muted/30 p-7 md:p-9">
 <div className="font-mono text-[10px] uppercase tracking-widest text-teal mb-4">
 Key takeaways
 </div>
 <ul className="space-y-3">
 {article.keyTakeaways.map((k) => (
 <li key={k} className="flex gap-3 text-[15.5px] leading-[1.65] text-body">
 <span
 aria-hidden
 className="shrink-0 mt-[0.55rem] w-1.5 h-1.5 rounded-full bg-teal"
 />
 <span>{k}</span>
 </li>
 ))}
 </ul>
 </div>

 {/* Related pages (internal links) */}
 <div className="mt-10 pt-8 border-t border-border-light">
 <div className="font-mono text-[10px] uppercase tracking-widest text-muted mb-4">
 Also on SimranShri
 </div>
 <div className="flex flex-wrap gap-2">
 {article.relatedPages.map((p) => (
 <Link
 key={p.href}
 href={p.href}
 className="inline-flex items-center gap-2 rounded-full bg-snow border border-border-light hover:border-teal hover:bg-teal-muted px-5 py-2.5 text-sm text-ink hover:text-teal transition-all"
 >
 {p.title}
 <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden>
 <path d="M5 8H11M11 8L8 5M11 8L8 11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
 </svg>
 </Link>
 ))}
 </div>
 </div>
 </article>
 </div>
 </div>
 </section>

 {/* CONTACT FORM */}
 <section className="bg-snow py-20 md:py-24 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
 <div className="lg:col-span-5">
 <FadeIn>
 <div className="lg:sticky lg:top-28">
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-4">
 Need to talk?
 </div>
 <h2 className="font-display text-[32px] md:text-[40px] leading-[1.1] text-ink mb-6">
 Reading is one step. The call is the next.
 </h2>
 <p className="text-[16px] md:text-[17px] leading-[1.65] text-body max-w-md">
 Our admissions team handles exactly the conversations this article is about —
 every hour, every day. Leave your number and we&rsquo;ll call back within 15
 minutes.
 </p>
 </div>
 </FadeIn>
 </div>
 <div className="lg:col-span-7">
 <FadeIn delay={0.08}>
 <ContactForm source={`blog/${article.slug}`} />
 </FadeIn>
 </div>
 </div>
 </div>
 </section>

 {/* RELATED POSTS */}
 {relatedPosts.length > 0 && (
 <section className="bg-white py-20 md:py-24 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
 <div>
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-4">
 Related articles
 </div>
 <h2 className="font-display text-[28px] md:text-[36px] leading-[1.1] text-ink">
 Continue reading.
 </h2>
 </div>
 <Link
 href="/blog"
 className="inline-flex items-center gap-2 text-teal font-medium text-sm hover:gap-3 transition-all"
 >
 All articles →
 </Link>
 </div>

 <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
 {relatedPosts.map((p) => (
 <Link
 key={p.slug}
 href={`/blog/${p.slug}`}
 className="group rounded-card overflow-hidden bg-white border border-border-light hover:border-teal hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(200, 78, 133,0.08)] transition-all"
 >
 <div className="relative aspect-[4/3] overflow-hidden">
 {/* eslint-disable-next-line @next/next/no-img-element */}
 <img
 src={p.image}
 alt={p.title}
 className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
 />
 </div>
 <div className="p-6 md:p-7">
 <div className="flex items-center gap-3 mb-3 text-[11px] font-mono uppercase tracking-widest text-teal">
 <span>{p.category}</span>
 <span className="text-muted">·</span>
 <span className="text-muted">{p.readMins} min</span>
 </div>
 <h3 className="font-display text-[20px] md:text-[22px] leading-[1.2] text-ink mb-3 group-hover:text-teal transition-colors">
 {p.title}
 </h3>
 <p className="text-[14.5px] leading-[1.6] text-body line-clamp-3">
 {p.excerpt}
 </p>
 </div>
 </Link>
 ))}
 </div>
 </div>
 </section>
 )}

 {/* FINAL CTA */}
 <section className="bg-ink text-white relative overflow-hidden">
 <AnimatedBlob />
 <div className="relative max-w-container mx-auto px-5 md:px-6 py-20 md:py-28">
 <div className="max-w-4xl mx-auto text-center">
 <FadeIn>
 <h2 className="font-display text-[clamp(36px,5vw,56px)] leading-[1.05] tracking-[-0.02em] mb-8">
 You have done the reading.
 <span className="block">
 <span className="text-teal-sage">Now do the call.</span>
 </span>
 </h2>
 </FadeIn>
 <FadeIn delay={0.1}>
 <div className="flex flex-wrap gap-3 justify-center">
 <Button href={telLink} variant="white" size="lg" withArrow>
 Call {SITE.phone}
 </Button>
 <Button href={waLink('Hi, I read the article and would like to speak to admissions.')} variant="ghost" size="lg" className="text-white hover:text-teal-sage">
 WhatsApp Now
 </Button>
 </div>
 </FadeIn>
 </div>
 </div>
 </section>
 </>
 );
}
