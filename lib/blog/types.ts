import type { BlogCategory } from './posts';

export type BlogBlock =
 | { type: 'p'; text: string }
 | { type: 'h2'; text: string; id: string }
 | { type: 'h3'; text: string }
 | { type: 'ul'; items: string[] }
 | { type: 'ol'; items: string[] }
 | { type: 'quote'; text: string }
 | { type: 'callout'; title: string; body: string; variant?: 'info' | 'warn' | 'teal' }
 | { type: 'link'; text: string; href: string }; // inline CTA block

export type BlogArticle = {
 slug: string;
 title: string;
 excerpt: string;
 category: BlogCategory;
 readMins: number;
 publishedISO: string;
 image: string;
 keywords: string[];

 // Editorial
 dek: string; // standfirst/subhead on the article page
 author: {
 name: string;
 role: string;
 bio: string;
 };
 reviewer?: {
 name: string;
 role: string;
 };
 toc: { text: string; id: string }[]; // H2 anchors for the TOC
 body: BlogBlock[];
 keyTakeaways: string[];
 relatedSlugs: string[]; // 3 other post slugs
 relatedPages: { title: string; href: string }[]; // service/location internal links
};
