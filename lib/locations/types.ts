export type LocationPage = {
 slug: string; // 'rehab-centre-delhi'
 city: string; // 'Delhi'
 title: string;
 metaDescription: string;
 keywords: string[];

 // Coordinates (used for pickup-calculator pre-set and schema)
 coords: { lng: number; lat: number };

 // Distance from HQ (km) and estimated pickup time
 distanceKm: number;
 pickupEta: string; // "~45 min"
 pickupAvailable: boolean; // false for distant cities where pickup is impractical

 hero: {
 eyebrow: string; // e.g. "Delhi · Coverage Area"
 h1: string; // 2-line headline
 subtitle: string;
 image: string;
 imageAlt: string;
 };

 stats: {
 label: string;
 value: string;
 }[];

 // Why families from THIS CITY come to SimranShri
 whyHere: {
 heading: string;
 points: {
 title: string;
 body: string;
 }[];
 };

 // How we serve this city (coverage model)
 serving: {
 heading: string;
 intro: string;
 items: {
 title: string;
 body: string;
 }[];
 };

 // Local meeting + aftercare + referral infrastructure
 infrastructure: {
 heading: string;
 intro: string;
 sections: {
 label: string; // "AA & NA Meetings in Delhi"
 items: string[]; // Bulleted list of named locations, hospitals, referral partners
 }[];
 };

 // City-specific FAQs (6-8)
 faqs: { q: string; a: string }[];
};
