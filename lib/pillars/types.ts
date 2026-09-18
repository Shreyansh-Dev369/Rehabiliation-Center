// A pillar page is a top-level topical authority hub. It is editorial in tone,
// clinically credible, and acts as the parent for a cluster of supporting blog
// articles and service pages. The shape mirrors the editorial bar set by
// lib/services/types.ts but is tuned for an information-intent reader rather
// than an admissions-intent reader.

export type PillarBlock =
 | { type: 'p'; text: string }
 | { type: 'h3'; text: string }
 | { type: 'ul'; items: string[] }
 | { type: 'ol'; items: string[] }
 | { type: 'callout'; title: string; body: string; variant?: 'info' | 'warn' | 'teal' };

export type PillarSection = {
 id: string; // anchor id for TOC / deep-links
 eyebrow: string; // "01 — Why this matters" etc.
 heading: string;
 body: PillarBlock[];
};

export type PillarChildLink = {
 title: string;
 href: string; // /blog/<slug> or /<service-slug>
 blurb: string; // one-line description, editorial
 status?: 'live' | 'upcoming';
};

export type PillarPage = {
 slug: string; // 'signs-of-addiction' (top-level route)
 title: string; // <title>
 metaDescription: string;
 keywords: string[];

 // Schema typing — clinicalCondition is right for withdrawal pages,
 // clinicalWebPage works for hubs that span multiple conditions.
 schemaType: 'clinicalCondition' | 'clinicalWebPage';
 conditionName?: string; // for clinicalCondition (e.g. 'Alcohol Withdrawal Syndrome')

 hero: {
 eyebrow: string; // small uppercase mono label
 h1: string;
 subtitle: string;
 image: string;
 imageAlt: string;
 };

 // 4 quick facts shown as a card under the hero, mirrors service atAGlance
 atAGlance: { label: string; value: string }[];

 // The "direct answer" block — AI-citation optimized. ~50-70 words. Plain.
 directAnswer: {
 question: string; // matches the page title intent
 answer: string; // first sentence MUST stand alone as a quotable fact
 };

 // Editorial body sections (5-8 sections). Each becomes a TOC entry.
 sections: PillarSection[];

 // Cluster index — articles + pages this pillar is the parent of.
 // 'live' entries link to real content; 'upcoming' show as "guide in
 // preparation" so the user sees the topical map without thin pages.
 cluster: {
 heading: string;
 intro: string;
 items: PillarChildLink[];
 };

 // Sibling pillars — semantic loop across the silo
 siblings: PillarChildLink[];

 // Treatment pages this pillar feeds into (admissions-intent)
 treatmentBridge: PillarChildLink[];

 // FAQ for FAQPage schema
 faqs: { q: string; a: string }[];
};
