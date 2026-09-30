import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';
import { getAllArticleSlugs } from '@/lib/blog/registry';
import { getLongTailPages } from '@/lib/seo/longtail';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const core = [
    '',
    '/about',
    '/admission-process',
    '/emergency-admission',
    '/cost-of-rehab-india',
    '/facilities',
    '/csr',
    '/contact',
    '/blog',
    '/treatment',
    '/locations',
    '/services',
    '/faqs',
    '/careers',
    '/donations',
    '/gallery',
    '/how-to-choose-trusted-rehab-centre-in-noida',
    '/alcohol-addiction-treatment-noida',
    '/tobacco-addiction-treatment-noida',
    '/de-addiction-counselling-in-noida',
    '/addiction-treatment-in-ghaziabad-rehab-centre',
    '/rehab-centre-in-kanpur-addiction-recovery',
    '/therapy-cocaine-addiction-recovery-noida',
  ].map((path) => ({
    url: `${SITE.url}${path}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: path === '' ? 1.0 : 0.8,
  }));

  const pillars = [
    '/signs-of-addiction',
    '/alcohol-withdrawal',
    '/drug-withdrawal',
    '/detox-process',
  ].map((path) => ({
    url: `${SITE.url}${path}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }));

  const services = [
    '/alcohol-addiction-treatment',
    '/drug-addiction-treatment',
    '/detox-program-india',
    '/family-therapy-addiction-india',
    '/de-addiction-counselling',
    '/relapse-prevention-aftercare-india',
    '/cocaine-addiction-treatment',
    '/heroin-smack-addiction-treatment',
    '/prescription-drug-addiction',
    '/poly-substance-addiction',
    '/opioid-addiction-treatment',
    '/tobacco-addiction-treatment',
    '/12-step-program',
    '/withdrawal-management',
    '/inpatient-rehabilitation',
    '/nasha-mukti-kendra-noida',
    '/nasha-mukti-kendra-delhi-ncr',
    '/brown-sugar-addiction-treatment',
    '/tramadol-addiction-treatment',
  ].map((path) => ({
    url: `${SITE.url}${path}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  const locationCities = [...SITE.cities, 'Greater Noida', 'Hapur', 'Sonipat', 'South Delhi'];
  const locations = locationCities.map((city) => ({
    url: `${SITE.url}/rehab-centre-${city.toLowerCase().replace(/\s+/g, '-')}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  const rehabKeywordCities = [
    '/rehabilitation-centre-in-delhi',
    '/rehabilitation-centre-in-gurgaon',
    '/rehabilitation-centre-in-faridabad',
    '/rehabilitation-centre-in-ghaziabad',
    '/rehabilitation-centre-in-greater-noida',
    '/rehabilitation-centre-in-noida',
  ].map((path) => ({
    url: `${SITE.url}${path}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.75,
  }));

  const blogs = getAllArticleSlugs().map((slug) => ({
    url: `${SITE.url}/blog/${slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.65,
  }));

  const longTail = getLongTailPages().map((page) => ({
    url: `${SITE.url}/${page.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.55,
  }));

  const legal = [
    '/privacy-policy',
    '/terms',
  ].map((path) => ({
    url: `${SITE.url}${path}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.3,
  }));

  return [...core, ...pillars, ...services, ...locations, ...rehabKeywordCities, ...blogs, ...longTail, ...legal];
}
