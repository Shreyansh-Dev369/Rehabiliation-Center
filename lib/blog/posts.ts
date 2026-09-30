import { articles as may2026Articles } from './articles/may-2026-ai-seo-articles';
import { getBlogImage } from './image-map';

export type BlogCategory =
  | 'Family Guides'
  | 'Treatment'
  | 'Recovery Stories'
  | 'Addiction Explained'
  | 'Aftercare';

export type BlogPost = {
  slug: string;
  href?: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  readMins: number;
  publishedISO: string; // 2026-04-20 etc.
  image: string;
  keywords: string[];
};

const pexels = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop`;

// Blog Post Entries
const blogPostEntries: BlogPost[] = [
  {
    slug: 'therapy-cocaine-addiction-recovery-noida',
    href: '/therapy-cocaine-addiction-recovery-noida/',
    title: 'How Therapy Supports Recovery from Cocaine Addiction in Noida',
    excerpt:
      'How Therapy Supports Recovery from Cocaine Addiction in Noida, including counselling, cravings, family support, rehabilitation and aftercare options.',
    category: 'Treatment',
    readMins: 8,
    publishedISO: '2026-09-29',
    image: '/blog/therapy-cocaine-addiction-recovery-noida.png',
    keywords: [
      'Cocaine Addiction Treatment in Noida',
      'Cocaine Rehab Centre in Noida',
      'Cocaine Addiction Treatment',
      'Rehab Centre',
      'Rehabilitation Centre Near me',
      'cocaine recovery',
      'addiction therapy',
    ],
  },
  {
    slug: 'rehab-centre-in-kanpur-addiction-recovery',
    href: '/rehab-centre-in-kanpur-addiction-recovery/',
    title: 'Finding the Right Rehab Centre for Addiction Recovery in Kanpur',
    excerpt:
      'Finding the Right Rehab Centre for Addiction Recovery in Kanpur – a practical guide to treatment options, family therapy, safety, aftercare and recovery.',
    category: 'Treatment',
    readMins: 8,
    publishedISO: '2026-09-29',
    image: '/blog/rehab-centre-in-kanpur-addiction-recovery.png',
    keywords: [
      'Rehab Centre in Kanpur',
      'rehab centre',
      'addiction treatment centre in Kanpur',
      'drug rehabilitation centre in Kanpur',
      'alcohol rehabilitation',
      'Family Therapy for Addiction',
      'addiction recovery',
    ],
  },
  {
    slug: 'addiction-treatment-in-ghaziabad-rehab-centre',
    href: '/addiction-treatment-in-ghaziabad-rehab-centre/',
    title: 'Addiction Treatment in Ghaziabad: Finding the Right Rehab Centre',
    excerpt:
      'Addiction Treatment in Ghaziabad: Finding the Right Rehab Centre for safe detox, counselling, relapse prevention, family support, and recovery planning.',
    category: 'Treatment',
    readMins: 8,
    publishedISO: '2026-09-26',
    image: '/blog/addiction-treatment-in-ghaziabad-rehab-centre.png',
    keywords: [
      'Rehab Centre in Ghaziabad',
      'Addiction Treatment in Ghaziabad',
      'Alcohol Rehabilitation Centre in Ghaziabad',
      'Rehab Centre Near me',
      'Nasha Mukti Kendra in Ghaziabad',
    ],
  },
  {
    slug: 'de-addiction-counselling-in-noida',
    href: '/de-addiction-counselling-in-noida/',
    title: 'How De Addiction Counselling in Noida Helps Overcome Addiction',
    excerpt:
      'De Addiction Counselling in Noida: How Counselling Helps Overcome Addiction with recovery support, relapse prevention, family counselling, and aftercare.',
    category: 'Treatment',
    readMins: 8,
    publishedISO: '2026-09-26',
    image: '/blog/de-addiction-counselling-in-noida.png',
    keywords: [
      'De Addiction Counselling in Noida',
      'alcohol addiction treatment in Noida',
      'alcohol rehabilitation centre in Noida',
      'addiction counselling',
      'Nasha Mukti Kendra Near me',
      '12 Step Addiction Recovery Program',
    ],
  },
  {
    slug: 'alcohol-addiction-treatment-noida',
    href: '/alcohol-addiction-treatment-noida/',
    title: 'Alcohol Addiction Treatment: Signs, Treatment Options, and Recovery',
    excerpt:
      'Alcohol Addiction Treatment: Signs, Treatment Options, and Recovery. Learn about detox, counselling, rehab, relapse prevention, and recovery in Noida.',
    category: 'Treatment',
    readMins: 8,
    publishedISO: '2026-09-24',
    image: '/blog/alcohol-addiction-treatment-noida.png',
    keywords: [
      'Alcohol Addiction Treatment',
      'Alcohol Addiction Centre in Noida',
      'Alcohol Rehab Centre Noida',
      'Alcohol Detox Program in Noida',
      'alcohol rehabilitation',
      'alcohol dependence treatment',
      'alcohol recovery',
      'relapse prevention',
      'addiction counselling',
      'rehab centre in Noida',
    ],
  },
  {
    slug: 'tobacco-addiction-treatment-noida',
    href: '/tobacco-addiction-treatment-noida/',
    title: 'Tobacco Addiction Treatment: Why Quitting Is Difficult and How Treatment Helps',
    excerpt:
      'Tobacco Addiction Treatment: Why Quitting Is Difficult and How Treatment Helps. Learn about nicotine dependence, counselling, withdrawal, and recovery.',
    category: 'Treatment',
    readMins: 9,
    publishedISO: '2026-09-24',
    image: '/blog/tobacco-addiction-treatment-noida.png',
    keywords: [
      'Tobacco Addiction Treatment',
      'Best Rehab Centre Noida',
      'De Addiction Counselling in Noida',
      'Nasha Mukti Kendra',
      'tobacco cessation',
      'nicotine dependence treatment',
      'tobacco rehabilitation',
      'tobacco counselling',
      'nicotine withdrawal',
      'tobacco recovery',
    ],
  },
  {
    slug: 'how-to-choose-trusted-rehab-centre-in-noida',
    href: '/how-to-choose-trusted-rehab-centre-in-noida/',
    title: 'How to Choose a Trusted Rehab Centre in Noida for Addiction Treatment',
    excerpt:
      'How to Choose a Trusted Rehab Centre in Noida for Addiction Treatment. Learn about counselling, medical care, relapse prevention, family support and aftercare.',
    category: 'Treatment',
    readMins: 8,
    publishedISO: '2026-04-25',
    image: '/blog/how-to-choose-trusted-rehab-centre-in-noida.png',
    keywords: [
      'Rehab Centre in Noida',
      'Nasha Mukti Kendra Noida',
      'Drug Rehab Centre Noida',
      'Best Rehab Centre Noida',
      'de-addiction centre',
      'addiction treatment',
    ],
  },
  {
    slug: 'drug-addiction-treatment',
    href: '/drug-addiction-treatment/',
    title: 'Drug Addiction Treatment: A Complete Guide to Recovery, Therapy & Support',
    excerpt:
      'Drug Addiction Treatment: A Complete Guide to Recovery, Therapy & Support, including detox, counselling, rehab options, recovery and aftercare in Noida.',
    category: 'Treatment',
    readMins: 9,
    publishedISO: '2026-04-26',
    image: '/blog/drug-addiction-treatment.png',
    keywords: [
      'Drug Addiction Treatment',
      'Nasha Mukti Kendra',
      'Drug Rehab Centre Noida',
      'Drug Addiction Centre in Noida',
      'Prescription Drug Addiction Treatment',
      'rehab centre in Noida',
      'addiction counselling in Noida',
      'de-addiction centre Noida',
    ],
  },
  ...may2026Articles.map((article) => ({
    slug: article.slug,
    title: article.title,
    excerpt: article.excerpt,
    category: article.category,
    readMins: article.readMins,
    publishedISO: article.publishedISO,
    image: article.image,
    keywords: article.keywords,
  })),
  {
    slug: 'how-to-talk-to-family-member-about-addiction',
    title: 'How to Talk to a Family Member About Getting Help for Addiction',
    excerpt:
      'Choosing the right moment, what to say, what not to say, and how to handle denial. A practical guide for families preparing the conversation.',
    category: 'Family Guides',
    readMins: 9,
    publishedISO: '2026-04-10',
    image: pexels(6962535),
    keywords: ['how to talk about addiction', 'addiction intervention', 'family conversation addiction'],
  },
  {
    slug: 'nasha-mukti-kendra-vs-private-rehab',
    title: 'Nasha Mukti Kendra vs Private Rehabilitation Centre: Which is Right?',
    excerpt:
      'Honest comparison of government centres, NGO facilities, and structured private rehab options — cost, quality, waiting times, and outcomes.',
    category: 'Treatment',
    readMins: 11,
    publishedISO: '2026-04-05',
    image: pexels(7596956),
    keywords: ['nasha mukti kendra vs private rehab', 'rehabilitation options india', 'choosing a rehab centre'],
  },
  {
    slug: 'what-happens-during-alcohol-detox',
    title: 'What Happens During Alcohol Detox — A Guide for Families',
    excerpt:
      'clinical explanation without jargon: withdrawal timeline, symptoms to expect, why clinical supervision matters, and how alcohol withdrawal monitoring processes work.',
    category: 'Treatment',
    readMins: 10,
    publishedISO: '2026-03-28',
    image: pexels(5890296),
    keywords: ['alcohol detox symptoms', 'alcohol withdrawal timeline', 'alcohol detox process'],
  },
  {
    slug: '12-step-program-indian-recovery',
    title: 'The Role of the 12-Step Program in Indian Addiction Recovery',
    excerpt:
      'What the 12 steps are, how they adapt to the Indian context, AA and NA meetings across Delhi NCR, and how structured rehab integrates the framework.',
    category: 'Recovery Stories',
    readMins: 8,
    publishedISO: '2026-03-22',
    image: pexels(7968639),
    keywords: ['12 step program india', 'aa meetings delhi', 'na program india'],
  },
  {
    slug: 'relapse-is-not-failure',
    title: 'Relapse is Not Failure: What Families Need to Know',
    excerpt:
      'Scientific framing of relapse as part of recovery, what to do immediately after a relapse, how structured aftercare reduces relapse risk, and when to re-admit.',
    category: 'Aftercare',
    readMins: 9,
    publishedISO: '2026-03-15',
    image: pexels(5837081),
    keywords: ['relapse after rehab india', 'what to do after relapse', 'relapse prevention'],
  },
  {
    slug: 'heroin-smack-addiction-india',
    title: 'Heroin and Smack Addiction in India: What Families Must Know',
    excerpt:
      'Why opioid addiction is clinically distinct from alcohol dependence, why cold turkey is dangerous, clinically supervised withdrawal, and the full treatment pathway.',
    category: 'Addiction Explained',
    readMins: 12,
    publishedISO: '2026-03-08',
    image: pexels(6648539),
    keywords: ['heroin smack addiction treatment india', 'opioid addiction india', 'smack detox'],
  },
  {
    slug: 'signs-of-alcohol-addiction-family',
    title: 'Signs of Alcohol Addiction Every Family Should Recognise',
    excerpt: 'Family-visible, physical, and behavioural signs that indicate alcohol dependency has moved beyond social use.',
    category: 'Addiction Explained',
    readMins: 7,
    publishedISO: '2026-03-01',
    image: pexels(5890296),
    keywords: ['signs of alcohol addiction', 'alcoholism symptoms india', 'spot alcohol problem'],
  },
  {
    slug: 'how-family-therapy-works-addiction',
    title: 'How Family Therapy Actually Works in Addiction Recovery',
    excerpt: 'What happens in a family therapy session, why enabling patterns need structured intervention, and what families gain from the process.',
    category: 'Family Guides',
    readMins: 8,
    publishedISO: '2026-02-22',
    image: pexels(6962535),
    keywords: ['family therapy addiction', 'family counselling rehab', 'codependency treatment'],
  },
  {
    slug: 'prescription-drug-addiction-india',
    title: 'Prescription Drug Addiction is Addiction — India Edition',
    excerpt: 'opioid or sedative misuse syrups, opioid or sedative misuse — dependency is real, dangerous, and under-treated. A primer for families.',
    category: 'Addiction Explained',
    readMins: 10,
    publishedISO: '2026-02-15',
    image: pexels(7968639),
    keywords: ['prescription drug addiction india', 'support addiction', 'support dependency'],
  },
  {
    slug: 'day-in-residential-rehab',
    title: 'A Day in Residential Rehab — Hour by Hour',
    excerpt: 'What residential addiction treatment actually looks like from waking to sleeping. Demystifies the structure for families.',
    category: 'Treatment',
    readMins: 7,
    publishedISO: '2026-02-08',
    image: pexels(7596956),
    keywords: ['residential rehab daily schedule', 'inpatient rehab day', 'what is residential treatment'],
  },
  {
    slug: 'what-to-pack-for-rehab-india',
    title: 'What to Pack When Admitting a Family Member to Rehab',
    excerpt: 'Practical packing list — what to bring, what to leave at home, and why certain restrictions matter clinically.',
    category: 'Family Guides',
    readMins: 5,
    publishedISO: '2026-02-01',
    image: pexels(5890296),
    keywords: ['what to pack for rehab', 'rehab admission checklist india', 'rehab packing list'],
  },
  {
    slug: 'aftercare-why-12-months-matter',
    title: 'Aftercare: Why continued support Matters More Than the First 30 Days',
    excerpt: 'Relapse risk is highest in months 2 to 6 post-discharge. Here is why structured long-term aftercare is what makes recovery stick.',
    category: 'Aftercare',
    readMins: 8,
    publishedISO: '2026-01-25',
    image: pexels(5837081),
    keywords: ['aftercare programme india', 'post-rehab followup', 'aftercare addiction'],
  },
  {
    slug: 'cbt-for-addiction-explained',
    title: 'CBT for Addiction: How Cognitive Behavioural Therapy Actually Works',
    excerpt: 'Plain-English explanation of CBT in addiction counselling and rehabilitation — trigger mapping, thought restructuring, and building behavioural alternatives.',
    category: 'Treatment',
    readMins: 9,
    publishedISO: '2026-01-18',
    image: pexels(7968639),
    keywords: ['cbt for addiction', 'cognitive behavioural therapy addiction', 'cbt de-addiction'],
  },
  {
    slug: 'cocaine-addiction-india',
    title: 'Cocaine Addiction in India — The Hidden Professional Epidemic',
    excerpt: 'Why cocaine is different from other dependencies, why the relapse window is weeks 3-8, and how treatment adapts to the stimulant profile.',
    category: 'Addiction Explained',
    readMins: 10,
    publishedISO: '2026-01-11',
    image: pexels(6648539),
    keywords: ['cocaine addiction india', 'stimulant addiction treatment', 'cocaine rehab delhi'],
  },
  {
    slug: 'how-to-choose-rehab-centre',
    title: 'How to Choose the Right Rehabilitation Centre in India',
    excerpt: 'Seven questions every family should ask before admitting — accreditation, psychiatrist involvement, aftercare, family therapy, and more.',
    category: 'Family Guides',
    readMins: 11,
    publishedISO: '2026-01-04',
    image: pexels(7596956),
    keywords: ['how to choose rehab centre', 'best rehabilitation centre india', 'rehab selection criteria'],
  },
  {
    slug: 'co-occurring-conditions-addiction',
    title: 'When Addiction Comes with Other health conditions',
    excerpt: 'Managing liver disease, hypertension, diabetes, and cardiac issues alongside addiction treatment — why specialist coordination matters.',
    category: 'Treatment',
    readMins: 9,
    publishedISO: '2025-12-28',
    image: pexels(5890296),
    keywords: ['co-occurring conditions addiction', 'addiction and liver disease', 'clinical complications rehab'],
  },
  {
    slug: 'intervention-family-addiction',
    title: 'Staging an Intervention — What Works, What Fails',
    excerpt: 'Structured intervention approaches for families where the patient refuses treatment. Evidence-based methods and what to avoid.',
    category: 'Family Guides',
    readMins: 10,
    publishedISO: '2025-12-21',
    image: pexels(6962535),
    keywords: ['addiction intervention family', 'how to stage intervention', 'craft intervention india'],
  },
  {
    slug: 'withdrawal-symptoms-substance-guide',
    title: 'Withdrawal Symptoms by Substance — What to Expect',
    excerpt: 'Alcohol, opioids, sedatives, cocaine, cannabis — substance-specific withdrawal timelines and what clinical supervision manages.',
    category: 'Addiction Explained',
    readMins: 12,
    publishedISO: '2025-12-14',
    image: pexels(5890296),
    keywords: ['withdrawal symptoms by substance', 'alcohol withdrawal', 'opioid withdrawal'],
  },
  {
    slug: 'alcohol-use-disorder-vs-alcoholism',
    title: 'Alcohol Use Disorder vs Alcoholism — Does the Language Matter?',
    excerpt: 'The clinical shift from moral framing ("alcoholism") to clinical framing ("alcohol use disorder") — and why the change matters for families.',
    category: 'Addiction Explained',
    readMins: 6,
    publishedISO: '2025-12-07',
    image: pexels(7596956),
    keywords: ['alcohol use disorder', 'alcoholism meaning', 'alcohol dependency terminology'],
  },
  {
    slug: 'cost-of-rehab-india-transparent',
    title: 'The Cost of Rehabilitation in India — What You Are Actually Paying For',
    excerpt: 'Transparent breakdown of what residential rehab fees cover — clinical supervision, therapy, family sessions, aftercare — and what drives the variation.',
    category: 'Family Guides',
    readMins: 9,
    publishedISO: '2025-11-30',
    image: pexels(7968639),
    keywords: ['cost of rehab india', 'rehabilitation centre fees', 'how much is rehab'],
  },
];

export const blogPosts: BlogPost[] = blogPostEntries.map((post) => ({
  ...post,
  image: getBlogImage(post.slug, post.image),
}));

export const blogCategories: BlogCategory[] = [
  'Family Guides',
  'Treatment',
  'Recovery Stories',
  'Addiction Explained',
  'Aftercare',
];
