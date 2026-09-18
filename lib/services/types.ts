// Types for a service page — each service file implements this interface.

export type ServicePage = {
 // URL + SEO
 slug: string; // e.g. 'alcohol-addiction-treatment'
 title: string; // <title>
 metaDescription: string; // <meta description>
 keywords: string[]; // primary keyword cluster

 // Hero
 hero: {
 eyebrow: string; // "Alcohol Addiction" etc.
 h1: string;
 subtitle: string;
 image: string; // Pexels or /public path
 imageAlt: string;
 };

 // At-a-glance fact panel (4 key facts)
 atAGlance: {
 label: string;
 value: string;
 }[];

 // Section 3: What is this addiction
 whatItIs: {
 heading: string;
 body: string; // 250-350 word markdown paragraph
 };

 // Section 4: Signs & symptoms
 signs: {
 heading: string;
 intro: string;
 categories: {
 label: string; // "Behavioural" / "Physical" / "Family-visible"
 items: string[];
 }[];
 };

 // Section 5: Who this is for
 whoFor: {
 heading: string;
 personas: {
 title: string; // "The spouse"
 body: string;
 }[];
 };

 // Section 6: Treatment pathway (5 stages)
 pathway: {
 heading: string;
 intro: string;
 stages: {
 title: string;
 body: string;
 duration?: string; // "Days 1-7" etc.
 }[];
 };

 // Section 7: Methods we use
 methods: {
 heading: string;
 intro: string;
 items: {
 name: string;
 description: string;
 }[];
 };

 // Section 8: Why SimranShri for this service
 whyUs: {
 heading: string;
 points: {
 title: string;
 body: string;
 }[];
 };

 // Section 9: Cost
 cost: {
 heading: string;
 body: string; // paragraph framing, NO hard prices
 };

 // Section 10: Outcomes + duration
 outcomes: {
 heading: string;
 intro: string;
 stats: {
 value: string; // "94%"
 label: string; // "Program completion rate"
 }[];
 durationBody: string;
 };

 // Section 11: FAQ
 faqs: { q: string; a: string }[];

 // Section 12: Related services
 related: {
 slug: string;
 title: string;
 tagline: string;
 }[];
};
