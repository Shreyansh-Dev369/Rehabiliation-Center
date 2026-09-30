const pexels = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1000&fit=crop`;

export const blogImageBySlug: Record<string, string> = {
  'therapy-cocaine-addiction-recovery-noida': '/blog/therapy-cocaine-addiction-recovery-noida.png',
  'rehab-centre-in-kanpur-addiction-recovery': '/blog/rehab-centre-in-kanpur-addiction-recovery.png',
  'addiction-treatment-in-ghaziabad-rehab-centre': '/blog/addiction-treatment-in-ghaziabad-rehab-centre.png',
  'de-addiction-counselling-in-noida': '/blog/de-addiction-counselling-in-noida.png',
  'alcohol-addiction-treatment-noida': '/blog/alcohol-addiction-treatment-noida.png',
  'tobacco-addiction-treatment-noida': '/blog/tobacco-addiction-treatment-noida.png',
  'how-to-choose-trusted-rehab-centre-in-noida': '/blog/how-to-choose-trusted-rehab-centre-in-noida.png',
  'drug-addiction-treatment': '/blog/drug-addiction-treatment.png',
  'nasha-mukti-kendra-delhi-ncr-checklist': '/facility/two-beds-room.png',
  'alcohol-rehab-noida-home-detox-unsafe': '/cards/new/alcohol-addiction.png',
  'drug-rehab-delhi-ncr-family-guide': '/cards/new/drug-addiction.png',
  'detox-centre-india-clinical-detox-explained': '/cards/new/medical-detox.png',
  'heroin-smack-withdrawal-treatment-aftercare': '/facility/three-beds-room.png',
  'cocaine-addiction-treatment-delhi-ncr-signs': '/facility/five-beds-room.png',
  'rehabilitation-centre-noida-admission-checklist': '/facility/counselling-session.png',
  'de-addiction-counselling-vs-rehab': '/cards/new/de-addiction-counselling.png',
  'relapse-prevention-plan-after-rehab': '/cards/new/relapse-prevention.png',
  'family-therapy-addiction-questions-answered': '/cards/new/family-therapy.png',
  'how-to-talk-to-family-member-about-addiction': '/simranshri/Simranshri_counselor_counselling.jpeg',
  'nasha-mukti-kendra-vs-private-rehab': '/simranshri/Entrance.png',
  'what-happens-during-alcohol-detox': '/simranshri/Simranshri_mindfulness_class.jpeg',
  '12-step-program-indian-recovery': '/simranshri/Simranshri_counselling_session.jpeg',
  'relapse-is-not-failure': '/simranshri/Sober_patient_year1.1.jpeg',
  'heroin-smack-addiction-india': '/simranshri/Simranshri_diwali_patient.jpeg',
  'signs-of-alcohol-addiction-family': '/simranshri/Simranshri_happy_patients.jpeg',
  'how-family-therapy-works-addiction': '/simranshri/Simranshri_diwali_havan.jpeg',
  'prescription-drug-addiction-india': '/simranshri/Simranshri_art_activity.jpeg',
  'day-in-residential-rehab': '/simranshri/Simranshri_patients_rangoli.jpeg',
  'what-to-pack-for-rehab-india': '/simranshri/Sober_patient_year1.jpeg',
  'aftercare-why-12-months-matter': '/simranshri/Vineet_group_seminar.jpeg',
  'cbt-for-addiction-explained': '/facility/prayer-session.png',
  'cocaine-addiction-india': pexels(6003556),
  'how-to-choose-rehab-centre': pexels(7596956),
  'co-occurring-conditions-addiction': pexels(7088497),
  'intervention-family-addiction': pexels(6962535),
  'withdrawal-symptoms-substance-guide': pexels(3985163),
  'alcohol-use-disorder-vs-alcoholism': pexels(3171199),
  'cost-of-rehab-india-transparent': pexels(7821478),
};

export function getBlogImage(slug: string, fallback: string): string {
  return blogImageBySlug[slug] ?? fallback;
}
