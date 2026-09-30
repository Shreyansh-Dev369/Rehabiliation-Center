import { SITE } from '@/lib/site';

export type LongTailCity = {
 name: string;
 slug: string;
 region: string;
 distance: string;
 travelTime: string;
 pickup: string;
 localAreas: string[];
 angle: string;
};

export type LongTailCluster = {
 key: string;
 label: string;
 slugPrefix: string;
 basePage: string;
 serviceName: string;
 intent: string;
 method: string;
 riskNote: string;
 related: { title: string; href: string }[];
};

export type LongTailPage = {
 slug: string;
 city: LongTailCity;
 cluster: LongTailCluster;
 title: string;
 description: string;
 h1: string;
 keyword: string;
 faqs: { q: string; a: string }[];
};

export const longTailCities: LongTailCity[] = [
 {
 name: 'Noida',
 slug: 'noida',
 region: 'Delhi NCR',
 distance: 'at the Sector 92 facility',
 travelTime: 'local admissions are usually coordinated the same day',
 pickup: 'pickup is available across Noida and Greater Noida',
 localAreas: ['Sector 92', 'Sector 62', 'Sector 18', 'Sector 137', 'Greater Noida', 'Noida Extension'],
 angle: 'families can visit, verify the facility, and attend family therapy without long-distance travel',
 },
 {
 name: 'Delhi',
 slug: 'delhi',
 region: 'Delhi NCR',
 distance: 'about 25 km from central Delhi',
 travelTime: 'typically 45 to 75 minutes depending on traffic',
 pickup: 'pickup is available across South, East, Central, West, and North Delhi',
 localAreas: ['South Delhi', 'East Delhi', 'Central Delhi', 'Dwarka', 'Saket', 'Lajpat Nagar'],
 angle: 'patients get distance from their using environment while family members remain close enough for weekly sessions',
 },
 {
 name: 'Delhi NCR',
 slug: 'delhi-ncr',
 region: 'Delhi NCR',
 distance: 'within practical reach of the NCR corridor',
 travelTime: 'usually 30 to 90 minutes from most NCR neighbourhoods',
 pickup: 'pickup is available across Delhi, Noida, Ghaziabad, Faridabad, and Gurugram',
 localAreas: ['Delhi', 'Noida', 'Ghaziabad', 'Faridabad', 'Gurugram', 'Greater Noida'],
 angle: 'the NCR location keeps clinical supervision structure, family access, and residential separation in balance',
 },
 {
 name: 'Ghaziabad',
 slug: 'ghaziabad',
 region: 'Delhi NCR',
 distance: 'about 35 km from Ghaziabad',
 travelTime: 'typically 60 to 90 minutes by road',
 pickup: 'pickup is available from Indirapuram, Vaishali, Raj Nagar, and nearby areas',
 localAreas: ['Indirapuram', 'Vaishali', 'Raj Nagar', 'Kaushambi', 'Vasundhara', 'Crossings Republik'],
 angle: 'families remain close to the centre while the patient is away from local triggers',
 },
 {
 name: 'Faridabad',
 slug: 'faridabad',
 region: 'Delhi NCR',
 distance: 'about 40 km from Faridabad',
 travelTime: 'typically 60 to 90 minutes by road',
 pickup: 'pickup is available from Faridabad and nearby NCR sectors',
 localAreas: ['Sector 15', 'Sector 21', 'NIT Faridabad', 'Old Faridabad', 'Ballabhgarh', 'Surajkund'],
 angle: 'families can access structured care without sending the patient to a remote facility',
 },
 {
 name: 'Gurugram',
 slug: 'gurugram',
 region: 'Delhi NCR',
 distance: 'about 55 km from Gurugram',
 travelTime: 'typically 90 to 120 minutes depending on traffic',
 pickup: 'pickup can be coordinated from Gurugram after the admissions call',
 localAreas: ['DLF Phase 1', 'DLF Phase 3', 'Golf Course Road', 'Sohna Road', 'Sector 56', 'MG Road'],
 angle: 'the Noida setting gives professional families privacy, distance, and practical aftercare access',
 },
 {
 name: 'Greater Noida',
 slug: 'greater-noida',
 region: 'Delhi NCR',
 distance: 'within local reach of the Noida facility',
 travelTime: 'typically 30 to 50 minutes by road',
 pickup: 'pickup is available from Greater Noida, Pari Chowk, and nearby sectors',
 localAreas: ['Pari Chowk', 'Alpha 1', 'Beta 2', 'Knowledge Park', 'Noida Extension', 'Yamuna Expressway'],
 angle: 'families can combine residential care with frequent involvement in the recovery plan',
 },
 {
 name: 'Meerut',
 slug: 'meerut',
 region: 'Western Uttar Pradesh',
 distance: 'about 95 km from Meerut',
 travelTime: 'usually 2 to 3 hours by road',
 pickup: 'admission travel can be coordinated after the clinical screening',
 localAreas: ['Shastri Nagar', 'Saket', 'Modipuram', 'Meerut Cantt', 'Kanker Khera', 'Pallavpuram'],
 angle: 'families get a Approved residential programme within a manageable travel distance',
 },
 {
 name: 'Agra',
 slug: 'agra',
 region: 'Uttar Pradesh',
 distance: 'about 200 km from Agra',
 travelTime: 'usually 3 to 4 hours by expressway',
 pickup: 'planned admission travel can be discussed with the admissions team',
 localAreas: ['Civil Lines', 'Sikandra', 'Kamla Nagar', 'Dayal Bagh', 'Tajganj', 'Agra Cantt'],
 angle: 'families looking beyond local options can access a structured Noida programme with aftercare guidance',
 },
 {
 name: 'Lucknow',
 slug: 'lucknow',
 region: 'Uttar Pradesh',
 distance: 'a planned intercity admission from Lucknow',
 travelTime: 'travel is usually planned in advance',
 pickup: 'the team guides families on documents, timing, and safe travel for admission',
 localAreas: ['Gomti Nagar', 'Hazratganj', 'Indira Nagar', 'Aliganj', 'Mahanagar', 'Aminabad'],
 angle: 'families choose Noida when they want residential separation, privacy, and a defined aftercare guidance',
 },
 {
 name: 'Kanpur',
 slug: 'kanpur',
 region: 'Uttar Pradesh',
 distance: 'a planned intercity admission from Kanpur',
 travelTime: 'travel is usually planned in advance',
 pickup: 'the admissions team helps coordinate timing and safe transfer to Noida',
 localAreas: ['Swaroop Nagar', 'Kakadeo', 'Civil Lines', 'Govind Nagar', 'Kidwai Nagar', 'Kalyanpur'],
 angle: 'families can move treatment away from local peer groups while keeping care in Uttar Pradesh',
 },
 {
 name: 'Jaipur',
 slug: 'jaipur',
 region: 'Rajasthan',
 distance: 'a planned intercity admission from Jaipur',
 travelTime: 'travel is usually planned in advance',
 pickup: 'families receive admission guidance before travel to the Noida centre',
 localAreas: ['Malviya Nagar', 'Vaishali Nagar', 'Mansarovar', 'C Scheme', 'Jagatpura', 'Tonk Road'],
 angle: 'the programme gives families a private residential option outside the patient local environment',
 },
 {
 name: 'Chandigarh',
 slug: 'chandigarh',
 region: 'Punjab and Haryana region',
 distance: 'a planned intercity admission from Chandigarh',
 travelTime: 'travel is usually planned in advance',
 pickup: 'the admissions team explains travel, documents, and admission timing',
 localAreas: ['Sector 17', 'Sector 22', 'Sector 35', 'Mohali', 'Panchkula', 'Zirakpur'],
 angle: 'families seeking residential care outside the home city can plan admission with privacy',
 },
 {
 name: 'Hapur',
 slug: 'hapur',
 region: 'Western Uttar Pradesh',
 distance: 'about 75 km from Hapur',
 travelTime: 'usually 90 minutes to 2 hours by road',
 pickup: 'admission travel can be coordinated after the clinical screening',
 localAreas: ['Pilkhua', 'Garhmukteshwar', 'Modinagar corridor', 'Meerut Road', 'Hapur city', 'Babugarh'],
 angle: 'families can use a structured Noida programme while keeping admission travel manageable',
},
{
 name: 'Sonipat',
 slug: 'sonipat',
 region: 'Haryana and Delhi NCR',
 distance: 'a planned intercity admission from Sonipat',
 travelTime: 'usually 2 to 3 hours depending on Delhi NCR traffic',
 pickup: 'the admissions team helps coordinate timing, route, documents, and safe transfer to Noida',
 localAreas: ['Model Town', 'Kundli', 'Murthal', 'Ganaur', 'Rai', 'Sonipat city'],
 angle: 'families seeking privacy can plan residential care outside the immediate home-city environment',
},
{
 name: 'Aligarh',
 slug: 'aligarh',
 region: 'Uttar Pradesh',
 distance: 'a planned intercity admission from Aligarh',
 travelTime: 'usually planned in advance by road',
 pickup: 'families receive admission and travel guidance before coming to Noida',
 localAreas: ['Civil Lines', 'Ramghat Road', 'Quarsi', 'Dodhpur', 'Sasni Gate', 'Aligarh city'],
 angle: 'families can choose residential separation and a defined aftercare plan outside the local using environment',
},
{
 name: 'Etah',
 slug: 'etah',
 region: 'Uttar Pradesh',
 distance: 'a planned intercity admission from Etah',
 travelTime: 'travel is usually planned in advance',
 pickup: 'the admissions team explains documents, timing, and safe travel for admission',
 localAreas: ['Etah city', 'Jalesar', 'Aliganj', 'Sakit', 'Awagarh', 'Kasganj corridor'],
 angle: 'families looking beyond local options can access structured residential treatment in Noida',
},
{
 name: 'Mathura',
 slug: 'mathura',
 region: 'Uttar Pradesh',
 distance: 'a planned intercity admission from Mathura',
 travelTime: 'usually planned in advance by road',
 pickup: 'admission travel and timing are discussed after clinical screening',
 localAreas: ['Mathura city', 'Vrindavan', 'Govardhan', 'Chhata', 'Kosi Kalan', 'Yamuna Expressway corridor'],
 angle: 'families can use the Noida facility for privacy, structure, and distance from local triggers',
},{
 name: 'South Delhi',
 slug: 'south-delhi',
 region: 'Delhi NCR',
 distance: 'about 30 to 40 km from South Delhi',
 travelTime: 'typically 60 to 90 minutes by road',
 pickup: 'pickup is available from South Delhi neighbourhoods',
 localAreas: ['Saket', 'Greater Kailash', 'Defence Colony', 'Hauz Khas', 'Lajpat Nagar', 'CR Park'],
 angle: 'families can stay actively involved while the patient is removed from immediate social triggers',
 },
 {
 name: 'East Delhi',
 slug: 'east-delhi',
 region: 'Delhi NCR',
 distance: 'about 20 to 35 km from East Delhi',
 travelTime: 'typically 45 to 75 minutes by road',
 pickup: 'pickup is available from East Delhi and nearby NCR areas',
 localAreas: ['Preet Vihar', 'Mayur Vihar', 'Patparganj', 'Laxmi Nagar', 'Anand Vihar', 'Vivek Vihar'],
 angle: 'the Noida location is close enough for family therapy but separate enough for residential stabilisation',
 },
 {
 name: 'Indirapuram',
 slug: 'indirapuram',
 region: 'Ghaziabad and Delhi NCR',
 distance: 'about 25 to 35 km from Indirapuram',
 travelTime: 'typically 45 to 75 minutes by road',
 pickup: 'pickup is available from Indirapuram, Vaishali, and Vasundhara',
 localAreas: ['Ahinsa Khand', 'Niti Khand', 'Vaibhav Khand', 'Shipra Suncity', 'Vaishali', 'Vasundhara'],
 angle: 'families can use a nearby residential programme without relying on a basic local detox setup',
 },
];

export const longTailClusters: LongTailCluster[] = [
 {
 key: 'rehabilitation-centre',
 label: 'Rehabilitation Centre',
 slugPrefix: 'rehabilitation-centre-in',
 basePage: '/inpatient-rehabilitation',
 serviceName: 'residential rehabilitation',
 intent: 'families comparing full residential rehab, clinical oversight, therapy structure, family sessions, and aftercare',
 method: 'assessment, supervised stabilisation, individual counselling, group therapy, family work, discharge planning, and continued aftercare',
 riskNote: 'A rehabilitation centre should not be chosen only by distance. Accreditation, clinical supervision, privacy, and aftercare matter more than a quick admission.',
 related: [
 { title: 'Inpatient Rehabilitation', href: '/inpatient-rehabilitation' },
 { title: 'Treatment Programs', href: '/treatment' },
 { title: 'Admission Process', href: '/admission-process' },
 ],
 },
 {
 key: 'nasha-mukti-kendra',
 label: 'Nasha Mukti Kendra',
 slugPrefix: 'nasha-mukti-kendra-in',
 basePage: '/nasha-mukti-kendra-noida',
 serviceName: 'nasha mukti and de-addiction treatment',
 intent: 'families searching for a nasha mukti kendra with clinical accountability instead of only isolation or peer support',
 method: 'clinical assessment, detox where needed, 12-step recovery, counselling, family therapy, and written aftercare',
 riskNote: 'The term nasha mukti kendra covers many types of facilities. For alcohol, opioid, sedative, or poly-substance dependence, clinical supervision is important.',
 related: [
 { title: 'Nasha Mukti Kendra Noida', href: '/nasha-mukti-kendra-noida' },
 { title: 'Nasha Mukti Kendra Delhi NCR', href: '/nasha-mukti-kendra-delhi-ncr' },
 { title: 'De-Addiction Counselling', href: '/de-addiction-counselling' },
 ],
 },
 {
 key: 'de-addiction-centre',
 label: 'De-Addiction Centre',
 slugPrefix: 'de-addiction-centre-in',
 basePage: '/treatment',
 serviceName: 'de-addiction treatment',
 intent: 'families who need a structured centre for stopping alcohol or drug use safely and rebuilding daily life',
 method: 'substance-specific assessment, withdrawal management, counselling, relapse planning, and family education',
 riskNote: 'Stopping suddenly can be unsafe for some substances. The first step is a clinical assessment, not a generic promise to quit.',
 related: [
 { title: 'Treatment Programs', href: '/treatment' },
 { title: 'De-Addiction Counselling', href: '/de-addiction-counselling' },
 { title: 'Withdrawal Management', href: '/withdrawal-management' },
 ],
 },
 {
 key: 'alcohol-rehab',
 label: 'Alcohol Rehab',
 slugPrefix: 'alcohol-rehab-in',
 basePage: '/alcohol-addiction-treatment',
 serviceName: 'alcohol rehabilitation',
 intent: 'families dealing with daily drinking, failed promises to stop, withdrawal symptoms, or health decline from alcohol',
 method: 'psychiatric assessment, clinically supervised alcohol detox, therapy, family sessions, anti-craving planning where appropriate, and aftercare',
 riskNote: 'Alcohol withdrawal can cause seizures or delirium tremens in dependent drinkers. Home detox is not safe for heavy long-term alcohol use.',
 related: [
 { title: 'Alcohol Addiction Treatment', href: '/alcohol-addiction-treatment' },
 { title: 'Alcohol Withdrawal', href: '/alcohol-withdrawal' },
 { title: 'Family Therapy', href: '/family-therapy-addiction-india' },
 ],
 },
 {
 key: 'drug-rehab',
 label: 'Drug Rehab',
 slugPrefix: 'drug-rehab-in',
 basePage: '/drug-addiction-treatment',
 serviceName: 'drug rehabilitation',
 intent: 'families facing heroin, smack, cocaine, prescription drug, cannabis, or mixed-substance use',
 method: 'toxicology-informed assessment, supervised withdrawal support, craving management, counselling, group work, and relapse prevention',
 riskNote: 'Drug treatment should be substance-specific. Opioids, stimulants, sedatives, and cannabis do not require the same plan.',
 related: [
 { title: 'Drug Addiction Treatment', href: '/drug-addiction-treatment' },
 { title: 'Drug Withdrawal', href: '/drug-withdrawal' },
 { title: 'Relapse Prevention', href: '/relapse-prevention-aftercare-india' },
 ],
 },
 {
 key: 'detox-centre',
 label: 'Detox Centre',
 slugPrefix: 'detox-centre-in',
 basePage: '/detox-program-india',
 serviceName: 'withdrawal monitoring',
 intent: 'families looking for safe withdrawal management before therapy begins',
 method: 'vital monitoring, withdrawal risk scoring, support where clinically indicated, nutrition, sleep restoration, and transition into therapy',
 riskNote: 'Detox alone is not complete treatment. It should lead into counselling, family work, relapse prevention, and aftercare.',
 related: [
 { title: 'withdrawal monitoring Program', href: '/detox-program-india' },
 { title: 'Withdrawal Management', href: '/withdrawal-management' },
 { title: 'The Detox Process', href: '/detox-process' },
 ],
 },
 {
 key: 'alcohol-addiction-treatment',
 label: 'Alcohol Addiction Treatment',
 slugPrefix: 'alcohol-addiction-treatment-in',
 basePage: '/alcohol-addiction-treatment',
 serviceName: 'alcohol addiction treatment',
 intent: 'patients and families looking for clinical treatment for alcohol use disorder',
 method: 'withdrawal monitoring when needed, CBT, motivational interviewing, group work, family therapy, 12-step support, and aftercare',
 riskNote: 'Alcohol addiction is a health condition, not a willpower problem. Treatment should address withdrawal, craving, behaviour, and the home environment.',
 related: [
 { title: 'Alcohol Addiction Treatment', href: '/alcohol-addiction-treatment' },
 { title: 'Cost of Rehab', href: '/cost-of-rehab-india' },
 { title: 'Emergency Admission', href: '/emergency-admission' },
 ],
 },
 {
 key: 'drug-addiction-treatment',
 label: 'Drug Addiction Treatment',
 slugPrefix: 'drug-addiction-treatment-in',
 basePage: '/drug-addiction-treatment',
 serviceName: 'drug addiction treatment',
 intent: 'families needing clinical care for illegal drugs, prescription drugs, or multiple substances',
 method: 'clinical assessment, detox or stabilisation, evidence-based therapy, family involvement, relapse mapping, and continuing care',
 riskNote: 'A short detox without therapy and aftercare usually does not address the cycle that keeps drug use active.',
 related: [
 { title: 'Drug Addiction Treatment', href: '/drug-addiction-treatment' },
 { title: 'Opioid Addiction Treatment', href: '/opioid-addiction-treatment' },
 { title: 'Prescription Drug Addiction', href: '/prescription-drug-addiction' },
 ],
 },
 {
 key: 'cocaine-addiction-treatment',
 label: 'Cocaine Addiction Treatment',
 slugPrefix: 'cocaine-addiction-treatment-in',
 basePage: '/cocaine-addiction-treatment',
 serviceName: 'cocaine addiction treatment',
 intent: 'families dealing with stimulant use, binge cycles, mood crashes, secrecy, financial harm, or relapse after short breaks',
 method: 'stimulant-specific counselling, sleep and mood stabilisation, craving work, trigger mapping, family boundaries, and relapse prevention',
 riskNote: 'Cocaine treatment is less about a dramatic physical detox and more about cravings, mood instability, triggers, and high-risk social environments.',
 related: [
 { title: 'Cocaine Addiction Treatment', href: '/cocaine-addiction-treatment' },
 { title: 'Drug Addiction Treatment', href: '/drug-addiction-treatment' },
 { title: 'Relapse Prevention', href: '/relapse-prevention-aftercare-india' },
 ],
 },
 {
 key: 'heroin-smack-addiction-treatment',
 label: 'Heroin/Smack Addiction Treatment',
 slugPrefix: 'heroin-smack-addiction-treatment-in',
 basePage: '/heroin-smack-addiction-treatment',
 serviceName: 'heroin and smack addiction treatment',
 intent: 'families facing opioid dependence, withdrawal fear, repeated relapse, or overdose risk',
 method: 'opioid assessment, clinically supervised withdrawal support, counselling, NA/12-step support, family therapy, and relapse prevention',
 riskNote: 'Opioid withdrawal is highly distressing and relapse risk can be serious. Treatment needs clinical and psychological support together.',
 related: [
 { title: 'Heroin/Smack Addiction Treatment', href: '/heroin-smack-addiction-treatment' },
 { title: 'Opioid Addiction Treatment', href: '/opioid-addiction-treatment' },
 { title: 'Drug Withdrawal', href: '/drug-withdrawal' },
 ],
 },
 {
 key: 'family-therapy-addiction',
 label: 'Family Therapy for Addiction',
 slugPrefix: 'family-therapy-for-addiction-in',
 basePage: '/family-therapy-addiction-india',
 serviceName: 'family therapy for addiction',
 intent: 'families who need help with enabling, conflict, boundaries, relapse warning signs, and post-discharge planning',
 method: 'structured family sessions, psychoeducation, boundary work, communication repair, relapse protocols, and aftercare participation',
 riskNote: 'Family therapy is not about blaming relatives. It gives the household a safer operating plan for recovery.',
 related: [
 { title: 'Family Therapy', href: '/family-therapy-addiction-india' },
 { title: 'Admission Process', href: '/admission-process' },
 { title: 'Relapse Prevention', href: '/relapse-prevention-aftercare-india' },
 ],
 },
 {
 key: 'relapse-prevention',
 label: 'Relapse Prevention',
 slugPrefix: 'relapse-prevention-in',
 basePage: '/relapse-prevention-aftercare-india',
 serviceName: 'relapse prevention and aftercare',
 intent: 'families worried about relapse after discharge, previous failed admissions, or weak follow-up',
 method: 'warning-sign mapping, routine design, outpatient follow-up, family check-ins, AA/NA linkage, and fast re-admission planning',
 riskNote: 'Relapse prevention starts before discharge. A patient should not leave rehab with only advice and no clear guidance.',
 related: [
 { title: 'Relapse Prevention & Aftercare', href: '/relapse-prevention-aftercare-india' },
 { title: '12-Step Program', href: '/12-step-program' },
 { title: 'Family Therapy', href: '/family-therapy-addiction-india' },
 ],
 },
 {
 key: 'de-addiction-counselling',
 label: 'De-Addiction Counselling',
 slugPrefix: 'de-addiction-counselling-in',
 basePage: '/de-addiction-counselling',
 serviceName: 'de-addiction counselling',
 intent: 'patients or families looking for counselling support before, during, or after residential treatment',
 method: 'individual counselling, motivational interviewing, CBT, relapse planning, family education, and aftercare check-ins',
 riskNote: 'Counselling can help early-stage addiction and aftercare, but severe dependence may need residential treatment and detox first.',
 related: [
 { title: 'De-Addiction Counselling', href: '/de-addiction-counselling' },
 { title: 'Treatment Programs', href: '/treatment' },
 { title: 'Contact Admissions', href: '/contact' },
 ],
 },
];

export function getLongTailPages(): LongTailPage[] {
 return longTailCities.flatMap((city) =>
 longTailClusters.map((cluster) => {
 const keyword = `${cluster.label} in ${city.name}`;
 const slug = `${cluster.slugPrefix}-${city.slug}`;
 return {
 slug,
 city,
 cluster,
 keyword,
 title: `${keyword} | SimranShri Rehabilitation Centre`,
 description: `${keyword} for families seeking Government approved addiction care from SimranShri Noida. ${cluster.serviceName}, family support, detox guidance, and aftercare.`,
 h1: `${keyword} with structured care from SimranShri.`,
 faqs: buildFaqs(city, cluster),
 };
 }),
  ).filter((page) => page.slug !== 'de-addiction-counselling-in-noida');
}

export function getLongTailPage(slug: string): LongTailPage | null {
 return getLongTailPages().find((page) => page.slug === slug) ?? null;
}

export function getLongTailSlugs(): string[] {
 return getLongTailPages().map((page) => page.slug);
}

export function getLongTailCount(): number {
 return longTailCities.length * longTailClusters.length;
}

function buildFaqs(city: LongTailCity, cluster: LongTailCluster) {
 return [
 {
 q: `Does SimranShri provide ${cluster.label.toLowerCase()} for ${city.name} families?`,
 a: `Yes. SimranShri serves ${city.name} families from its Government approved Noida rehabilitation centre. The facility is ${city.distance}; ${city.travelTime}. ${city.pickup}.`,
 },
 {
 q: `Is the centre actually located in ${city.name}?`,
 a: `The residential facility is located at ${SITE.address.street}, ${SITE.address.city}. This page is for ${city.name} families comparing care options. We disclose the location clearly because residential separation, family access, and safe admission planning all matter.`,
 },
 {
 q: `What does ${cluster.serviceName} include?`,
 a: `The care plan may include ${cluster.method}. The exact plan is decided after assessment, because alcohol, opioids, stimulants, sedatives, and mixed substance use require different clinical decisions.`,
 },
 {
 q: 'Can admission happen in an emergency?',
 a: `Emergency admissions are assessed case by case. Families can call the 24/7 admissions desk at ${SITE.phone} to discuss substance use, withdrawal risk, safety, travel, documents, and the fastest appropriate next step.`,
 },
 {
 q: 'Will the process be confidential?',
 a: 'Yes. Calls, assessments, admission details, counselling notes, and family discussions are handled confidentially and are not shared outside the clinical team without appropriate consent.',
 },
 ];
}
