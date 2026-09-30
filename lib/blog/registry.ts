import type { BlogArticle } from './types';
import { article as therapyCocaineRecoveryNoida } from './articles/therapy-cocaine-addiction-recovery-noida';
import { article as rehabCentreKanpur } from './articles/rehab-centre-in-kanpur-addiction-recovery';
import { article as addictionTreatmentGhaziabad } from './articles/addiction-treatment-in-ghaziabad-rehab-centre';
import { article as deAddictionCounsellingNoida } from './articles/de-addiction-counselling-in-noida';
import { article as alcoholAddictionTreatmentNoida } from './articles/alcohol-addiction-treatment-noida';
import { article as tobaccoAddictionTreatmentNoida } from './articles/tobacco-addiction-treatment-noida';
import { article as howToChooseTrustedRehab } from './articles/how-to-choose-trusted-rehab-centre-in-noida';
import { article as drugAddictionTreatment } from './articles/drug-addiction-treatment';
import { article as howToTalk } from './articles/how-to-talk-to-family-member-about-addiction';
import { article as nashaMuktiVsPrivate } from './articles/nasha-mukti-kendra-vs-private-rehab';
import { article as whatHappensAlcoholDetox } from './articles/what-happens-during-alcohol-detox';
import { article as twelveStepIndian } from './articles/12-step-program-indian-recovery';
import { article as relapseNotFailure } from './articles/relapse-is-not-failure';
import { article as heroinSmack } from './articles/heroin-smack-addiction-india';
import { article as signsAlcoholFamily } from './articles/signs-of-alcohol-addiction-family';
import { article as familyTherapyWorks } from './articles/how-family-therapy-works-addiction';
import { article as prescriptionDrug } from './articles/prescription-drug-addiction-india';
import { article as dayInRehab } from './articles/day-in-residential-rehab';
import { article as packForRehab } from './articles/what-to-pack-for-rehab-india';
import { article as aftercare12Months } from './articles/aftercare-why-12-months-matter';
import { article as cbtExplained } from './articles/cbt-for-addiction-explained';
import { article as cocaineIndia } from './articles/cocaine-addiction-india';
import { article as chooseRehab } from './articles/how-to-choose-rehab-centre';
import { article as coOccurring } from './articles/co-occurring-conditions-addiction';
import { article as intervention } from './articles/intervention-family-addiction';
import { article as withdrawalGuide } from './articles/withdrawal-symptoms-substance-guide';
import { article as audVsAlcoholism } from './articles/alcohol-use-disorder-vs-alcoholism';
import { article as costTransparent } from './articles/cost-of-rehab-india-transparent';
import { articles as may2026Articles } from './articles/may-2026-ai-seo-articles';
import { getBlogImage } from './image-map';

// Registry of all fully-written blog articles.
// Each article is imported and keyed by slug. Adding a new article is a
// two-step edit: create the file under ./articles/, then register it here.
const rawArticles: BlogArticle[] = [
  therapyCocaineRecoveryNoida,
  rehabCentreKanpur,
  addictionTreatmentGhaziabad,
  deAddictionCounsellingNoida,
  alcoholAddictionTreatmentNoida,
  tobaccoAddictionTreatmentNoida,
  howToChooseTrustedRehab,
  drugAddictionTreatment,
  howToTalk,
  nashaMuktiVsPrivate,
  whatHappensAlcoholDetox,
  twelveStepIndian,
  relapseNotFailure,
  heroinSmack,
  signsAlcoholFamily,
  familyTherapyWorks,
  prescriptionDrug,
  dayInRehab,
  packForRehab,
  aftercare12Months,
  cbtExplained,
  cocaineIndia,
  chooseRehab,
  coOccurring,
  intervention,
  withdrawalGuide,
  audVsAlcoholism,
  costTransparent,
  ...may2026Articles,
];

const articles: BlogArticle[] = rawArticles.map((article) => ({
  ...article,
  image: getBlogImage(article.slug, article.image),
}));

export const articleRegistry: Record<string, BlogArticle> = Object.fromEntries(
  articles.map((a) => [a.slug, a]),
);

export function getArticle(slug: string): BlogArticle | null {
  return articleRegistry[slug] ?? null;
}

export function getAllArticleSlugs(): string[] {
  return Object.keys(articleRegistry);
}
